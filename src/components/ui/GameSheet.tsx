import { Modal, Pressable, StyleSheet, View, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { colors } from '@/theme/theme';
import { GameText } from './GameText';
import { Icon, type IconName } from './Icon';

interface Props extends Pick<ViewProps, 'children'> {
  title: string;
  icon: IconName;
  tint: string;
  onClose: () => void;
}

export function GameSheet({ title, icon, tint, onClose, children }: Props) {
  const reduced = useReducedMotion();

  return (
    <Modal transparent animationType={reduced ? 'none' : 'fade'} onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent>
      <View style={styles.scrim}>
        <Pressable style={StyleSheet.absoluteFill} accessible={false} onPress={onClose} />
        <SafeAreaView style={styles.safe} edges={['bottom']} pointerEvents="box-none">
          <View style={styles.sheet} accessibilityViewIsModal>
            <View style={styles.header}>
              <View style={[styles.icon, { backgroundColor: tint }]}><Icon name={icon} size={30} /></View>
              <GameText kind="title" accessibilityRole="header" style={styles.title}>{title}</GameText>
              <Pressable accessibilityRole="button" accessibilityLabel="Close details" onPress={onClose} style={styles.close}>
                <Icon name="close" size={25} />
              </Pressable>
            </View>
            {children}
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: '#37234F66', justifyContent: 'flex-end' },
  safe: { width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 10, paddingBottom: 10 },
  sheet: { backgroundColor: colors.paper, borderRadius: 28, padding: 18, gap: 12, borderWidth: 2, borderColor: '#ECD4E9' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  icon: { width: 48, height: 48, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontSize: 28 },
  close: { width: 48, height: 48, backgroundColor: colors.lilac, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
});
