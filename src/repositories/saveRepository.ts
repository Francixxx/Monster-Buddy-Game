import { migrateDatabase, type Database } from '../database/database';
import { validateSave } from '../engine/game';
import type { GameSave, MonsterColor, MonsterStats, Room } from '../types/game';

export interface SaveRepository {
  load(): Promise<GameSave | null>;
  save(snapshot: GameSave): Promise<void>;
}

interface SaveRow extends MonsterStats {
  adopted_at: number;
  nickname: string;
  color: MonsterColor;
  coins: number;
  xp: number;
  last_interaction_at: number;
  last_room: Room;
  music_muted: 0 | 1;
}

export async function createSaveRepository(database: Database): Promise<SaveRepository> {
  await migrateDatabase(database);

  return {
    async load() {
      const row = await database.first<SaveRow>(`
        SELECT adopted_at, nickname, color, fullness, happiness, cleanliness, energy,
          coins, xp, last_interaction_at, last_room, music_muted
        FROM player_profile
        LEFT JOIN monster_profile USING (id)
        LEFT JOIN monster_statistics USING (id)
        LEFT JOIN player_progression USING (id)
        LEFT JOIN save_data USING (id)
        WHERE player_profile.id = 1
      `);
      if (!row) return null;

      return validateSave({
        adoptedAt: row.adopted_at,
        monster: { nickname: row.nickname, color: row.color },
        stats: { fullness: row.fullness, happiness: row.happiness, cleanliness: row.cleanliness, energy: row.energy },
        coins: row.coins,
        xp: row.xp,
        lastInteractionAt: row.last_interaction_at,
        lastRoom: row.last_room,
        musicMuted: row.music_muted === 1,
      });
    },
    async save(snapshot) {
      const { adoptedAt, monster, stats, coins, xp, lastInteractionAt, lastRoom, musicMuted } = validateSave(snapshot);

      await database.transaction(async (transaction) => {
        await transaction.run(`
          INSERT INTO player_profile VALUES (1, ?)
          ON CONFLICT(id) DO UPDATE SET adopted_at = excluded.adopted_at
        `, adoptedAt);
        await transaction.run(`
          INSERT INTO monster_profile VALUES (1, ?, ?)
          ON CONFLICT(id) DO UPDATE SET nickname = excluded.nickname, color = excluded.color
        `, monster.nickname, monster.color);
        await transaction.run(`
          INSERT INTO monster_statistics VALUES (1, ?, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET fullness = excluded.fullness, happiness = excluded.happiness,
            cleanliness = excluded.cleanliness, energy = excluded.energy
        `, stats.fullness, stats.happiness, stats.cleanliness, stats.energy);
        await transaction.run(`
          INSERT INTO player_progression VALUES (1, ?, ?)
          ON CONFLICT(id) DO UPDATE SET coins = excluded.coins, xp = excluded.xp
        `, coins, xp);
        await transaction.run(`
          INSERT INTO save_data (id, last_interaction_at, last_room, music_muted) VALUES (1, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET last_interaction_at = excluded.last_interaction_at,
            last_room = excluded.last_room, music_muted = excluded.music_muted
        `, lastInteractionAt, lastRoom, musicMuted ? 1 : 0);
      });
    },
  };
}
