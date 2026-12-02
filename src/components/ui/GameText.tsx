import { Text, type TextProps } from 'react-native';

import { colors, fonts } from '@/theme/theme';

export function GameText({ kind = 'body', style, ...props }: TextProps & { kind?: keyof typeof fonts }) {
  return <Text {...props} style={[{ color: colors.ink, fontFamily: fonts[kind] }, style]} />;
}
