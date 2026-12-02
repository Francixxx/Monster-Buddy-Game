import { Redirect, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { BackHandler } from 'react-native';

import { RoomScreen } from '@/features/living-room/RoomScreen';
import { useGame } from '@/stores/gameStore';
import { isRoom, type Room } from '@/types/game';

export default function RoomRoute() {
  const router = useRouter();
  const { room } = useLocalSearchParams<{ room: string }>();
  const status = useGame((state) => state.status);
  const save = useGame((state) => state.save);
  const hasSave = save !== null;
  const visit = useGame((state) => state.visit);

  const navigate = useCallback((target: Room) => {
    router.replace({ pathname: '/room/[room]', params: { room: target } });
  }, [router]);

  useFocusEffect(useCallback(() => {
    if (status !== 'ready' || !hasSave || !isRoom(room)) return;
    visit(room);
    if (room === 'living-room') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      navigate('living-room');
      return true;
    });
    return () => subscription.remove();
  }, [hasSave, navigate, room, status, visit]));

  if (status !== 'ready') return <Redirect href="/" />;
  if (!save) return <Redirect href="/adopt" />;
  if (!isRoom(room)) return <Redirect href={{ pathname: '/room/[room]', params: { room: 'living-room' } }} />;

  return <RoomScreen key={room} room={room} save={save} onNavigate={navigate} />;
}
