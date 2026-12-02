import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';

import { SplashScreen } from '@/features/onboarding/SplashScreen';
import { useGame } from '@/stores/gameStore';

export default function IndexRoute() {
  const [showedSplash, setShowedSplash] = useState(false);
  const status = useGame((state) => state.status);
  const save = useGame((state) => state.save);
  const initialize = useGame((state) => state.initialize);

  useEffect(() => {
    const timer = setTimeout(() => setShowedSplash(true), 950);
    return () => clearTimeout(timer);
  }, []);

  if (status === 'ready' && showedSplash) {
    return save ? <Redirect href={{ pathname: '/room/[room]', params: { room: save.lastRoom } }} /> : <Redirect href="/adopt" />;
  }

  return <SplashScreen failed={status === 'error'} onRetry={() => { void initialize(); }} />;
}
