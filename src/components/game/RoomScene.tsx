import { Canvas, Group, ImageSVG, Skia } from '@shopify/react-native-skia';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { makeRoomArtwork, roomHeight, roomWidth } from '../../../assets/backgrounds/roomArtwork';
import { InteractiveMochi } from '@/components/monster/InteractiveMochi';
import { Icon } from '@/components/ui/Icon';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { tapFeedback } from '@/services/feedback';
import type { MonsterAnimation, MonsterColor, Room } from '@/types/game';

interface Props {
  room: Room;
  color: MonsterColor;
  nickname: string;
  mood: MonsterAnimation;
  onPet: () => void;
}

export function RoomScene({ room, color, nickname, mood, onPet }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const [layout, setLayout] = useState({ width: screenWidth, height: 0 });
  const [lit, setLit] = useState(false);
  const reduced = useReducedMotion();
  const drift = useSharedValue(0);
  const svg = useMemo(() => Skia.SVG.MakeFromString(makeRoomArtwork(room, lit)), [room, lit]);
  const size = Math.max(126, Math.min(layout.width * .64, layout.height * .62, 310));
  const characterTop = layout.height * .82 - size;

  useEffect(() => {
    if (reduced) return;
    drift.set(withRepeat(withTiming(1, { duration: 1800 }), -1, true));
    return () => {
      cancelAnimation(drift);
      drift.set(0);
    };
  }, [reduced, drift]);

  const floating = useAnimatedStyle(() => ({
    opacity: .57 + drift.get() * .38,
    transform: [{ translateY: -6 * drift.get() }],
  }));

  function onLayout(event: LayoutChangeEvent) {
    const { width, height } = event.nativeEvent.layout;
    setLayout((previous) => width === previous.width && height === previous.height ? previous : { width, height });
  }

  return (
    <View style={styles.scene} onLayout={onLayout}>
      {layout.height > 0 && <>
        <View style={StyleSheet.absoluteFill} pointerEvents="none" importantForAccessibility="no-hide-descendants">
          <Canvas style={styles.canvas}>
            <Group transform={[{ scaleX: layout.width / roomWidth }, { scaleY: layout.height / roomHeight }]}>
              <ImageSVG svg={svg} x={0} y={0} width={roomWidth} height={roomHeight} />
            </Group>
          </Canvas>
        </View>
        <Animated.View style={[styles.sparkle, { left: '23%', top: '58%' }, floating]} pointerEvents="none"><Icon name="star" size={22} /></Animated.View>
        <Animated.View style={[styles.sparkle, { right: '18%', top: '51%' }, floating]} pointerEvents="none"><Icon name="star" size={17} /></Animated.View>
        {room === 'living-room' && (
          <Pressable style={styles.lamp} accessibilityRole="switch" accessibilityState={{ checked: lit }}
            accessibilityLabel="Living room lamp" onPress={() => { setLit(!lit); tapFeedback(); }}>
            <Icon name="lamp" size={23} />
          </Pressable>
        )}
        <View style={[styles.character, { top: characterTop }]} pointerEvents="box-none">
          <InteractiveMochi color={color} nickname={nickname} mood={mood} size={size} onPlay={onPet}
            dragX={Math.max(0, (layout.width - size) / 2 - 9)}
            dragUp={Math.max(0, characterTop - 42)}
            dragDown={Math.max(0, layout.height - characterTop - size - 14)} />
        </View>
      </>}
    </View>
  );
}

const styles = StyleSheet.create({
  scene: { flex: 1, minHeight: 245, overflow: 'hidden' },
  canvas: { flex: 1 },
  character: { position: 'absolute', width: '100%', alignItems: 'center' },
  sparkle: { position: 'absolute' },
  lamp: { position: 'absolute', top: '38%', right: 9, width: 50, height: 50, zIndex: 1, borderRadius: 25,
    alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF5DF', borderWidth: 1, borderColor: '#E7BEA6' },
});
