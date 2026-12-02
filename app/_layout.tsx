import { Fredoka_600SemiBold } from '@expo-google-fonts/fredoka/600SemiBold';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as NativeSplash from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { RoomMusic } from '@/components/game/RoomMusic';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gameStore } from '@/stores/gameStore';
import { colors } from '@/theme/theme';

void NativeSplash.preventAutoHideAsync().catch(() => undefined);

const gameFonts = { Fredoka_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold };

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(gameFonts);
  const reduced = useReducedMotion();
  const ready = fontsLoaded || Boolean(fontError);

  useEffect(() => {
    void gameStore.getState().initialize();
    const subscription = AppState.addEventListener('change', () => { void gameStore.getState().flush(); });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (ready) void NativeSplash.hideAsync().catch(() => undefined);
  }, [ready]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.lilac }}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: reduced ? 'none' : 'fade', contentStyle: { backgroundColor: colors.lilac } }} />
      <RoomMusic />
    </GestureHandlerRootView>
  );
}
