import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import Animated, { cancelAnimation, Easing, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { MonsterAnimation, MonsterColor } from '@/types/game';
import { MochiArtwork } from './MochiArtwork';
import { beats, mochiMoves, type MochiMove } from './mochiMoves';

interface Props {
  color: MonsterColor;
  size: number;
  animation?: MonsterAnimation;
  reaction?: number;
  move?: MochiMove;
  onPress?: () => void;
  label?: string;
  animate?: boolean;
  shadow?: boolean;
}

export function Mochi({ color, size, animation = 'idle', reaction = 0, move = 'hop', onPress, label, animate = true, shadow = true }: Props) {
  const reduced = useReducedMotion();
  const [blinking, setBlinking] = useState(false);
  const breathe = useSharedValue(0);
  const progress = useSharedValue(0);
  const movement = mochiMoves[move];

  useEffect(() => {
    if (!animate || reduced) return;
    breathe.set(withRepeat(withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.sin) }), -1, true));
    return () => {
      cancelAnimation(breathe);
      breathe.set(0);
    };
  }, [animate, breathe, reduced]);

  useEffect(() => {
    if (!animate || reduced) return;
    let open: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setBlinking(true);
      open = setTimeout(() => setBlinking(false), 140);
    }, 3400);
    return () => {
      clearInterval(interval);
      clearTimeout(open);
    };
  }, [animate, reduced]);

  useEffect(() => {
    if (!animate || !reaction || reduced) return;
    progress.set(withTiming(1, { duration: movement.duration, easing: Easing.linear }));
    return () => {
      cancelAnimation(progress);
      progress.set(0);
    };
  }, [animate, movement, progress, reaction, reduced]);

  const animatedStyle = useAnimatedStyle(() => {
    const phase = progress.get();
    const breath = breathe.get();
    const stretch = interpolate(phase, beats, movement.stretch);
    return {
      transform: [
        { translateX: size * interpolate(phase, beats, movement.x) },
        { translateY: size * interpolate(phase, beats, movement.y) - 3 * breath },
        { rotate: `${interpolate(phase, beats, movement.tilt)}deg` },
        { scaleX: 1 - .015 * breath - .65 * stretch },
        { scaleY: 1 + .021 * breath + stretch },
      ],
    };
  });

  const artwork = (
    <>
      {shadow && <View style={[styles.shadow, { width: size * .69, height: size * .09, bottom: size * .057 }]} />}
      <Animated.View style={animatedStyle}>
        <MochiArtwork color={color} animation={animation} blinking={!reduced && animate && blinking} size={size} />
      </Animated.View>
    </>
  );

  if (onPress) {
    return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
      style={[styles.frame, { width: size, height: size }]}>{artwork}</Pressable>;
  }
  return <View style={[styles.frame, { width: size, height: size }]}>{artwork}</View>;
}

const styles = StyleSheet.create({
  frame: { alignItems: 'center', justifyContent: 'center' },
  shadow: { position: 'absolute', backgroundColor: '#673A79', opacity: .23, borderRadius: 999 },
});
