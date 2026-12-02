import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { GameText } from '@/components/ui/GameText';
import { Icon } from '@/components/ui/Icon';
import { statDetails } from '@/constants/rooms';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors } from '@/theme/theme';
import { statKeys, type MonsterStats, type Stat } from '@/types/game';

export function StatusIndicators({ stats, onSelect }: { stats: MonsterStats; onSelect: (stat: Stat) => void }) {
  return <View style={styles.row}>{statKeys.map((stat) => <StatTile key={stat} stat={stat} value={stats[stat]} onPress={() => onSelect(stat)} />)}</View>;
}

function StatTile({ stat, value, onPress }: { stat: Stat; value: number; onPress: () => void }) {
  const details = statDetails[stat];
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${details.title}, ${value} of 100`} accessibilityHint="Opens details"
      onPress={onPress} style={({ pressed }) => [styles.tile, pressed && styles.pressed]}>
      <View style={styles.tileTop}>
        <Icon name={stat} size={24} /><GameText kind="heavy" style={styles.value}>{value}</GameText>
      </View>
      <GameText style={styles.label} adjustsFontSizeToFit numberOfLines={1} minimumFontScale={.7}>{details.title}</GameText>
      <StatBar value={value} fill={details.fill} track={details.tile} />
    </Pressable>
  );
}

export function StatBar({ value, fill, track }: { value: number; fill: string; track: string }) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(value);

  useEffect(() => {
    progress.set(reduced ? value : withTiming(value, { duration: 320 }));
    return () => cancelAnimation(progress);
  }, [progress, reduced, value]);

  const style = useAnimatedStyle(() => ({ width: `${progress.get()}%` }));

  return <View style={[styles.track, { backgroundColor: track }]}><Animated.View style={[styles.fill, { backgroundColor: fill }, style]} /></View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6 },
  tile: { flex: 1, backgroundColor: colors.paper, borderRadius: 16, padding: 7, borderWidth: 1, borderBottomWidth: 3, borderColor: '#EDD5D2', gap: 3 },
  pressed: { transform: [{ scale: .96 }] },
  tileTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  value: { fontSize: 15, fontVariant: ['tabular-nums'] },
  label: { color: colors.muted, fontSize: 11, textAlign: 'center' },
  track: { height: 7, borderRadius: 8, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 8 },
});
