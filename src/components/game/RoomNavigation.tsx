import { Pressable, StyleSheet, View } from 'react-native';

import { GameText } from '@/components/ui/GameText';
import { Icon } from '@/components/ui/Icon';
import { roomDetails } from '@/constants/rooms';
import { colors } from '@/theme/theme';
import { rooms, type Room } from '@/types/game';

export function RoomNavigation({ active, onNavigate }: { active: Room; onNavigate: (room: Room) => void }) {
  return (
    <View style={styles.dock}>
      {rooms.map((room) => {
        const selected = room === active;
        const { tab, title, tile } = roomDetails[room];
        return (
          <Pressable key={room} accessibilityRole="tab" accessibilityLabel={title} accessibilityState={{ selected }}
            onPress={() => onNavigate(room)} style={({ pressed }) => [styles.tab, selected && styles.active, pressed && styles.pressed]}>
            <View style={[styles.icon, { backgroundColor: tile }]}><Icon name={room} size={27} /></View>
            <GameText kind="heavy" style={[styles.label, selected && styles.activeLabel]}>{tab}</GameText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  dock: { flexDirection: 'row', gap: 2, padding: 5, backgroundColor: colors.paper, borderRadius: 24, borderWidth: 1.5, borderColor: '#E8CAD0' },
  tab: { flex: 1, minHeight: 58, alignItems: 'center', justifyContent: 'center', gap: 2, borderRadius: 17, paddingVertical: 3 },
  active: { backgroundColor: '#F6EBFC' },
  pressed: { opacity: .7 },
  icon: { width: 39, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 13 },
  label: { fontSize: 12, textAlign: 'center', color: colors.muted, lineHeight: 16 },
  activeLabel: { color: colors.purpleDark },
});
