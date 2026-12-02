import { Pressable, StyleSheet, type PressableProps } from 'react-native';

import { colors } from '@/theme/theme';
import { GameText } from './GameText';
import { Icon } from './Icon';

export function GameButton({ label, arrow, ...props }: PressableProps & { label: string; arrow?: boolean }) {
  return (
    <Pressable {...props} accessibilityRole="button" accessibilityState={{ disabled: Boolean(props.disabled) }}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, props.disabled && styles.disabled]}>
      <GameText kind="title" style={styles.label}>{label}</GameText>
      {arrow && <Icon name="arrow" size={22} tint="#FFFFFF" />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 58, backgroundColor: colors.purple, borderRadius: 20, borderWidth: 1.5,
    borderColor: '#6842A6', borderBottomWidth: 5, alignItems: 'center', justifyContent: 'center',
    flexDirection: 'row', gap: 9, paddingHorizontal: 20, paddingVertical: 9 },
  pressed: { transform: [{ translateY: 2 }], backgroundColor: '#6641A6' },
  disabled: { opacity: 0.65 },
  label: { color: '#FFFFFF', fontSize: 22, textAlign: 'center' },
});
