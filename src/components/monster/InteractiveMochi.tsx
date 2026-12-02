import { useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { GestureDetector, useCompetingGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Animated, { cancelAnimation, clamp, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { GameText } from '@/components/ui/GameText';
import { Icon, type IconName } from '@/components/ui/Icon';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { tapFeedback } from '@/services/feedback';
import { colors } from '@/theme/theme';
import type { MonsterAnimation, MonsterColor } from '@/types/game';
import { Mochi } from './Mochi';
import { mochiMoves, tapMoves, type MochiMove } from './mochiMoves';

interface Props {
  color: MonsterColor;
  nickname: string;
  mood: MonsterAnimation;
  size: number;
  dragX: number;
  dragUp: number;
  dragDown: number;
  onPlay: () => void;
}

const returnSpring = { stiffness: 245, damping: 18, overshootClamping: true };
const activateAction = [{ name: 'activate' }];

export function InteractiveMochi({ color, nickname, mood, size, dragX, dragUp, dragDown, onPlay }: Props) {
  const reduced = useReducedMotion();
  const [held, setHeld] = useState(false);
  const [reaction, setReaction] = useState<{ move: MochiMove; id: number }>();
  const tapCount = useRef(0);
  const nextId = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);
  const originX = useSharedValue(0);
  const originY = useSharedValue(0);
  const move = reaction && mochiMoves[reaction.move];

  useEffect(() => () => clearTimeout(timer.current), []);

  function play(nextMove: MochiMove) {
    onPlay();
    tapFeedback();
    clearTimeout(timer.current);
    setReaction({ move: nextMove, id: ++nextId.current });
    timer.current = setTimeout(() => setReaction(undefined), mochiMoves[nextMove].duration + 260);
  }

  function playNextMove() {
    const nextMove = tapMoves[tapCount.current % tapMoves.length] ?? 'hop';
    tapCount.current += 1;
    play(nextMove);
  }

  function startDrag() {
    clearTimeout(timer.current);
    setReaction(undefined);
    setHeld(true);
  }

  function finishDrag(canceled: boolean) {
    setHeld(false);
    if (!canceled) play('land');
  }

  const tap = useTapGesture({
    maxDistance: 10,
    onDeactivate: (event) => {
      'worklet';
      if (!event.canceled) scheduleOnRN(playNextMove);
    },
  });
  const pan = usePanGesture({
    minDistance: 8,
    maxPointers: 1,
    shouldCancelWhenOutside: false,
    onActivate: () => {
      'worklet';
      cancelAnimation(offsetX);
      cancelAnimation(offsetY);
      originX.set(offsetX.get());
      originY.set(offsetY.get());
      scheduleOnRN(startDrag);
    },
    onUpdate: (event) => {
      'worklet';
      offsetX.set(clamp(originX.get() + event.translationX, -dragX, dragX));
      offsetY.set(clamp(originY.get() + event.translationY, -dragUp, dragDown));
    },
    onDeactivate: (event) => {
      'worklet';
      offsetX.set(reduced ? 0 : withSpring(0, returnSpring));
      offsetY.set(reduced ? 0 : withSpring(0, returnSpring));
      scheduleOnRN(finishDrag, event.canceled);
    },
  });
  const gesture = useCompetingGestures(pan, tap);

  const bodyStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: offsetX.get() },
      { translateY: offsetY.get() },
      { rotate: `${reduced ? 0 : clamp(offsetX.get() / 6, -14, 14)}deg` },
    ],
  }));
  const shadowStyle = useAnimatedStyle(() => {
    const lift = Math.max(0, -offsetY.get());
    return {
      opacity: Math.max(.10, .24 - lift / 650),
      transform: [
        { translateX: offsetX.get() },
        { translateY: Math.max(0, offsetY.get()) * .65 },
        { scale: Math.max(.63, 1 - lift / 320) },
      ],
    };
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View accessible accessibilityRole="button" accessibilityLabel={`Play with ${nickname}`}
        accessibilityHint="Does a little trick"
        accessibilityActions={Platform.OS === 'android' ? activateAction : undefined}
        onAccessibilityAction={Platform.OS === 'android' ? ({ nativeEvent }) => {
          if (nativeEvent.actionName === 'activate') playNextMove();
        } : undefined}
        onAccessibilityTap={Platform.OS === 'ios' ? playNextMove : undefined}
        style={[styles.frame, { width: size, height: size }]}>
        <Animated.View pointerEvents="none" style={[styles.shadow, {
          width: size * .69, height: size * .09, bottom: size * .057,
        }, shadowStyle]} />
        <Animated.View style={bodyStyle} pointerEvents="none">
          <Mochi color={color} size={size} animation={held ? 'excited' : move?.mood ?? mood}
            reaction={reaction?.id} move={reaction?.move} shadow={false} />
          {reaction && move && <>
            {!reduced && <PlaySparkles key={reaction.id} icon={move.icon} />}
            <View pointerEvents="none" style={styles.reaction} accessibilityLiveRegion="polite">
              <Icon name={move.icon} size={19} />
              <GameText style={styles.caption}>{move.caption}</GameText>
            </View>
          </>}
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

function PlaySparkles({ icon }: { icon: IconName }) {
  const flight = useSharedValue(0);

  useEffect(() => {
    flight.set(withTiming(1, { duration: 670 }));
    return () => cancelAnimation(flight);
  }, [flight]);

  const left = useAnimatedStyle(() => ({
    opacity: 1 - flight.get() ** 2,
    transform: [{ translateX: -17 * flight.get() }, { translateY: -31 * flight.get() }, { rotate: '-16deg' }],
  }));
  const right = useAnimatedStyle(() => ({
    opacity: 1 - flight.get() ** 2,
    transform: [{ translateX: 19 * flight.get() }, { translateY: -38 * flight.get() }, { rotate: '14deg' }],
  }));

  return (
    <>
      <Animated.View pointerEvents="none" style={[styles.leftSparkle, left]}><Icon name={icon} size={25} /></Animated.View>
      <Animated.View pointerEvents="none" style={[styles.rightSparkle, right]}><Icon name={icon} size={21} /></Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  frame: { alignItems: 'center', justifyContent: 'center' },
  shadow: { position: 'absolute', backgroundColor: '#673A79', borderRadius: 999 },
  reaction: { position: 'absolute', alignSelf: 'center', top: -12, minHeight: 33, borderRadius: 18, paddingHorizontal: 9,
    backgroundColor: colors.paper, borderColor: '#DDB6D8', borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 5 },
  caption: { fontSize: 14 },
  leftSparkle: { position: 'absolute', left: '6%', top: '24%' },
  rightSparkle: { position: 'absolute', right: '5%', top: '20%' },
});
