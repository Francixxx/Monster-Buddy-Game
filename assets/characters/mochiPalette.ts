import type { MonsterColor } from '@/types/game';

export const mochiPalette = {
  lavender: { name: 'Lavender', light: '#E8CDFF', main: '#C79AEE', shade: '#A676DA', line: '#694A95', blush: '#F493C5' },
  mint: { name: 'Mint', light: '#D4FADE', main: '#8DDAB7', shade: '#69B993', line: '#437D72', blush: '#F4A1B8' },
  peach: { name: 'Peach', light: '#FFE2C4', main: '#FFBCA4', shade: '#E19591', line: '#9D5764', blush: '#F17F9C' },
} satisfies Record<MonsterColor, Record<string, string>>;
