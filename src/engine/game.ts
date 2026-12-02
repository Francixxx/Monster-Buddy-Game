import { monsterColors, rooms, statKeys, type Adoption, type GameSave, type MonsterAnimation, type MonsterStats, type Room } from '../types/game';

export const maxNicknameLength = 16;
export const defaultNickname = 'Mochi';
export const starterCoins = 100;

export function adoptMonster(adoption: Adoption, now: number): GameSave {
  return {
    adoptedAt: now,
    monster: { nickname: adoption.nickname.trim() || defaultNickname, color: adoption.color },
    stats: { fullness: 86, happiness: 82, cleanliness: 94, energy: 76 },
    coins: starterCoins,
    xp: 0,
    lastInteractionAt: now,
    lastRoom: 'living-room',
    musicMuted: false,
  };
}

export function petMonster(save: GameSave, now: number): GameSave {
  return {
    ...save,
    stats: { ...save.stats, happiness: Math.min(100, save.stats.happiness + 3) },
    lastInteractionAt: Math.max(save.lastInteractionAt, now),
  };
}

export function visitRoom(save: GameSave, room: Room): GameSave {
  return room === save.lastRoom ? save : { ...save, lastRoom: room };
}

export function getMonsterMood(stats: MonsterStats): MonsterAnimation {
  if (stats.energy < 25) return 'sleeping';
  if (stats.fullness < 30) return 'hungry';
  if (stats.happiness < 30) return 'sad';
  return 'idle';
}

export function validateSave(save: GameSave): GameSave {
  const nickname = save.monster.nickname;
  const isCounter = (value: number) => Number.isSafeInteger(value) && value >= 0;

  if (typeof nickname !== 'string' || nickname !== nickname.trim() || !nickname || nickname.length > maxNicknameLength
    || !monsterColors.includes(save.monster.color) || !rooms.includes(save.lastRoom)
    || typeof save.musicMuted !== 'boolean'
    || !statKeys.every((key) => Number.isInteger(save.stats[key]) && save.stats[key] >= 0 && save.stats[key] <= 100)
    || ![save.coins, save.xp, save.adoptedAt, save.lastInteractionAt].every(isCounter)
    || save.lastInteractionAt < save.adoptedAt) {
    throw new Error('Invalid local game save');
  }
  return save;
}
