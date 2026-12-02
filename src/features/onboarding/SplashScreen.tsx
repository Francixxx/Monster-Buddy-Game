import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Mochi } from '@/components/monster/Mochi';
import { GameButton } from '@/components/ui/GameButton';
import { GameText } from '@/components/ui/GameText';
import { StoryBackdrop } from '@/components/ui/StoryBackdrop';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors } from '@/theme/theme';

export function SplashScreen({ failed, onRetry }: { failed: boolean; onRetry: () => void }) {
  const reduced = useReducedMotion();
  const bob = useSharedValue(0);

  useEffect(() => {
    if (reduced) return;
    bob.set(withRepeat(withTiming(1, { duration: 850, easing: Easing.inOut(Easing.sin) }), -1, true));
    return () => {
      cancelAnimation(bob);
      bob.set(0);
    };
  }, [bob, reduced]);

  const logoMotion = useAnimatedStyle(() => ({ transform: [{ translateY: bob.get() * -7 }, { rotate: `${bob.get() * 2 - 1}deg` }] }));

  return (
    <View style={styles.screen}>
      <StoryBackdrop />
      <SafeAreaView style={styles.content}>
        <Animated.View style={[styles.wordmark, logoMotion]} accessibilityRole="header" accessibilityLabel="My Little Monster">
          <GameText kind="title" style={styles.smallTitle}>My Little</GameText>
          <GameText kind="title" style={styles.title}>Monster</GameText>
        </Animated.View>
        <Mochi color="lavender" size={232} animation="excited" />
        {failed ? (
          <View style={styles.error}>
            <GameText style={styles.subtitle} accessibilityLiveRegion="polite">Your game couldn’t open. Try again?</GameText>
            <GameButton label="Try again" onPress={onRetry} />
          </View>
        ) : (
          <View style={styles.loading} accessible accessibilityLabel="Getting your room ready">
            <ActivityIndicator color={colors.purple} />
            <GameText style={styles.subtitle}>Getting your room ready…</GameText>
          </View>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.lilac },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 20 },
  wordmark: { alignItems: 'center' },
  smallTitle: { fontSize: 37, color: colors.purpleDark, textAlign: 'center' },
  title: { fontSize: 63, color: colors.ink, textAlign: 'center', lineHeight: 67, textShadowColor: '#FFFFFF', textShadowOffset: { width: 0, height: 4 }, textShadowRadius: 1 },
  subtitle: { fontSize: 16, color: colors.muted, textAlign: 'center' },
  loading: { alignItems: 'center', gap: 8 },
  error: { gap: 12, width: '100%', maxWidth: 300 },
});
