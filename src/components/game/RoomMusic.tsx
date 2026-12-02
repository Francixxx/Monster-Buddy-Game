import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { usePathname } from 'expo-router';
import { useEffect, useState } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

import { useGame } from '@/stores/gameStore';

const roomLoop: number = require('../../../assets/sounds/mochi-room.wav');

export function RoomMusic() {
  const player = useAudioPlayer(roomLoop);
  const pathname = usePathname();
  const musicEnabled = useGame((state) => state.save !== null && !state.save.musicMuted);
  const shouldPlay = musicEnabled && pathname.startsWith('/room/');
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    player.loop = true;
    player.volume = .28;
    void setAudioModeAsync({
      interruptionMode: 'mixWithOthers',
      playsInSilentMode: false,
      shouldPlayInBackground: false,
    }).then(() => {
      if (mounted) setSessionReady(true);
    }).catch(() => undefined);
    return () => { mounted = false; };
  }, [player]);

  useEffect(() => {
    if (!sessionReady) return;

    function syncPlayback(state: AppStateStatus) {
      if (shouldPlay && state === 'active') player.play();
      else player.pause();
    }

    const subscription = AppState.addEventListener('change', syncPlayback);
    syncPlayback(AppState.currentState);
    return () => subscription.remove();
  }, [player, sessionReady, shouldPlay]);

  return null;
}
