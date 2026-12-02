export const monsterColors = ['lavender', 'mint', 'peach'] as const;
export type MonsterColor = (typeof monsterColors)[number];

export const rooms = ['living-room', 'kitchen', 'bathroom', 'bedroom', 'playground'] as const;
export type Room = (typeof rooms)[number];

export const statKeys = ['fullness', 'happiness', 'cleanliness', 'energy'] as const;
export type Stat = (typeof statKeys)[number];
export type MonsterStats = Record<Stat, number>;

export type MonsterAnimation = 'idle' | 'blinking' | 'happy' | 'sad' | 'hungry'
  | 'eating' | 'sleeping' | 'bathing' | 'dancing' | 'excited' | 'playing' | 'leveling-up';

export interface Adoption {
  nickname: string;
  color: MonsterColor;
}

export interface GameSave {
  adoptedAt: number;
  monster: Adoption;
  stats: MonsterStats;
  coins: number;
  xp: number;
  lastInteractionAt: number;
  lastRoom: Room;
  musicMuted: boolean;
}

export function isRoom(value: string): value is Room {
  return rooms.some((room) => room === value);
}
