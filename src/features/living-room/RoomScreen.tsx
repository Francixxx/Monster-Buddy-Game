import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { RoomNavigation } from '@/components/game/RoomNavigation';
import { RoomScene } from '@/components/game/RoomScene';
import { StatBar, StatusIndicators } from '@/components/game/StatusIndicators';
import { Mochi } from '@/components/monster/Mochi';
import { GameButton } from '@/components/ui/GameButton';
import { GameSheet } from '@/components/ui/GameSheet';
import { GameText } from '@/components/ui/GameText';
import { Icon } from '@/components/ui/Icon';
import { roomDetails, statDetails } from '@/constants/rooms';
import { getMonsterMood } from '@/engine/game';
import { tapFeedback } from '@/services/feedback';
import { useGame } from '@/stores/gameStore';
import { colors } from '@/theme/theme';
import type { GameSave, Room, Stat } from '@/types/game';

interface Props {
  room: Room;
  save: GameSave;
  onNavigate: (room: Room) => void;
}

export function RoomScreen({ room, save, onNavigate }: Props) {
  const pet = useGame((state) => state.pet);
  const toggleMusic = useGame((state) => state.toggleMusic);
  const flush = useGame((state) => state.flush);
  const saveFailed = useGame((state) => state.saveFailed);
  const [sheet, setSheet] = useState<Stat | 'help'>();
  const { nickname, color } = save.monster;
  const activeRoom = roomDetails[room];
  const selectedStat = sheet && sheet !== 'help' ? statDetails[sheet] : undefined;
  const selectedValue = sheet && sheet !== 'help' ? save.stats[sheet] : 0;
  const { fontScale, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  function show(detail: Stat | 'help') {
    tapFeedback();
    setSheet(detail);
  }

  function navigate(target: Room) {
    setSheet(undefined);
    if (target !== room) {
      tapFeedback();
      onNavigate(target);
    }
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: activeRoom.background }]}>
      <ScrollView contentContainerStyle={[styles.content, { minHeight: Math.max(0, height - insets.top - insets.bottom) }]}
        scrollEnabled={fontScale > 1.3 || height - insets.top - insets.bottom < 564} showsVerticalScrollIndicator={false}
        bounces={false}>
        <View style={styles.hud}>
          <View style={styles.topRow}>
            <View style={styles.profile}>
              <View style={styles.avatar}><Mochi color={color} size={44} animate={false} shadow={false} /></View>
              <View style={styles.nameBlock}>
                <GameText kind="title" style={styles.name} numberOfLines={1}>{nickname}</GameText>
                <GameText kind="heavy" style={styles.stage}>Baby Monster</GameText>
              </View>
            </View>
            <View style={styles.coins} accessible accessibilityLabel={`${save.coins} coins`}>
              <Icon name="coin" size={26} />
              <GameText kind="title" style={styles.balance}>{save.coins}</GameText>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="How to play" onPress={() => show('help')}
              style={({ pressed }) => [styles.help, pressed && styles.pressed]}>
              <Icon name="help" size={25} />
            </Pressable>
          </View>
          <StatusIndicators stats={save.stats} onSelect={show} />
          {saveFailed && <Pressable accessibilityRole="button" onPress={() => { void flush(); }} style={styles.saveError}>
            <GameText accessibilityLiveRegion="polite" style={styles.message}>Couldn’t save. Tap to retry.</GameText>
          </Pressable>}
        </View>
        <View style={styles.room}>
          <RoomScene room={room} color={color} nickname={nickname} mood={getMonsterMood(save.stats)} onPet={pet} />
          <View style={styles.titleRow} pointerEvents="box-none">
            <View style={styles.roomSign} pointerEvents="none">
              <Icon name={room} size={25} />
              <GameText kind="title" accessibilityRole="header" style={styles.title}
                numberOfLines={1} adjustsFontSizeToFit minimumFontScale={.7}>{activeRoom.title}</GameText>
            </View>
            <Pressable accessibilityRole="switch" accessibilityLabel="Room music" accessibilityState={{ checked: !save.musicMuted }}
              onPress={() => { toggleMusic(); tapFeedback(); }}
              style={({ pressed }) => [styles.music, save.musicMuted && styles.musicMuted, pressed && styles.pressed]}>
              <Icon name={save.musicMuted ? 'music-off' : 'music'} size={24} />
            </Pressable>
          </View>
        </View>
        <View style={[styles.dock, { backgroundColor: activeRoom.tile }]}>
          <View style={styles.hint}>
            <Icon name={room === 'living-room' ? 'hand' : room} size={20} />
            <GameText style={styles.message}>{activeRoom.description}</GameText>
          </View>
          <RoomNavigation active={room} onNavigate={navigate} />
        </View>
      </ScrollView>
      {sheet === 'help' && (
        <GameSheet title="How to play" icon="hand" tint="#FDE6DD" onClose={() => setSheet(undefined)}>
          <GameText style={styles.sheetText}>Tap {nickname} to see a hop, a wiggle, or a dance. Drag your monster around and let go to bounce back. Tap a meter to see how your monster feels, or use the buttons below to explore.</GameText>
          <GameButton label="Got it" onPress={() => setSheet(undefined)} />
        </GameSheet>
      )}
      {sheet && sheet !== 'help' && selectedStat && (
        <GameSheet title={selectedStat.title} icon={sheet} tint={selectedStat.tile} onClose={() => setSheet(undefined)}>
          <GameText kind="title" style={styles.statScore}>{selectedValue} / 100</GameText>
          <StatBar value={selectedValue} fill={selectedStat.fill} track={selectedStat.tile} />
          <GameText style={styles.sheetText}>{selectedStat.description}</GameText>
          {room !== selectedStat.room && (
            <GameButton label={`Visit ${roomDetails[selectedStat.room].title}`} arrow onPress={() => navigate(selectedStat.room)} />
          )}
        </GameSheet>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1 },
  hud: { paddingHorizontal: 12, paddingTop: 5, gap: 9 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  profile: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 7 },
  avatar: { width: 48, height: 48, borderRadius: 18, borderWidth: 1, borderColor: '#DFC3E2', backgroundColor: '#F9ECFC',
    alignItems: 'center', justifyContent: 'center' },
  nameBlock: { flex: 1, justifyContent: 'center' },
  name: { fontSize: 25, lineHeight: 28 },
  stage: { fontSize: 11, color: colors.muted },
  coins: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 45, paddingHorizontal: 8, borderRadius: 18,
    borderWidth: 1, borderBottomWidth: 3, borderColor: '#EDCAA2', backgroundColor: '#FFF6DF' },
  balance: { fontSize: 22, color: '#70472E', fontVariant: ['tabular-nums'] },
  help: { width: 48, height: 48, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center',
    borderRadius: 18, borderWidth: 1, borderColor: '#E7CED7', borderBottomWidth: 3 },
  pressed: { opacity: .7 },
  room: { flex: 1, minHeight: 245 },
  titleRow: { position: 'absolute', top: 10, width: '100%', alignItems: 'center', paddingHorizontal: 63 },
  roomSign: { backgroundColor: '#FFF9EE', borderRadius: 18, borderWidth: 1.5, borderColor: '#D5A6A3',
    paddingHorizontal: 13, paddingVertical: 4, alignItems: 'center', flexDirection: 'row', gap: 6, maxWidth: '100%' },
  title: { fontSize: 25, flexShrink: 1 },
  music: { position: 'absolute', right: 12, top: 0, width: 48, height: 48, borderRadius: 18, alignItems: 'center',
    justifyContent: 'center', backgroundColor: colors.lilac, borderColor: '#D6B9E4', borderWidth: 1, borderBottomWidth: 3 },
  musicMuted: { backgroundColor: colors.cream },
  dock: { paddingHorizontal: 10, paddingBottom: 6, borderTopWidth: 1, borderColor: '#C58FA038', gap: 3 },
  hint: { minHeight: 29, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 3 },
  message: { fontSize: 13, color: colors.muted, textAlign: 'center', flexShrink: 1 },
  saveError: { minHeight: 44, borderRadius: 15, padding: 6, backgroundColor: '#FFE0C5', justifyContent: 'center' },
  sheetText: { fontSize: 17, lineHeight: 24, color: colors.muted },
  statScore: { fontSize: 28 },
});
