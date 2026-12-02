import { Redirect } from 'expo-router';

import { AdoptionScreen } from '@/features/onboarding/AdoptionScreen';
import { useGame } from '@/stores/gameStore';

export default function AdoptRoute() {
  const status = useGame((state) => state.status);
  const save = useGame((state) => state.save);

  if (status !== 'ready') return <Redirect href="/" />;
  if (save) return <Redirect href={{ pathname: '/room/[room]', params: { room: save.lastRoom } }} />;

  return <AdoptionScreen />;
}
