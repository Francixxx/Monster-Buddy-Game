export type SqlValue = string | number | null;

export interface SqlConnection {
  exec(sql: string): Promise<void>;
  run(sql: string, ...bindings: SqlValue[]): Promise<void>;
  first<T>(sql: string, ...bindings: SqlValue[]): Promise<T | null>;
}

export interface Database extends SqlConnection {
  transaction(task: (connection: SqlConnection) => Promise<void>): Promise<void>;
}

const migrations = [
  `
    CREATE TABLE player_profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      adopted_at INTEGER NOT NULL CHECK (adopted_at >= 0)
    );
    CREATE TABLE monster_profile (
      id INTEGER PRIMARY KEY REFERENCES player_profile(id) ON DELETE CASCADE,
      nickname TEXT NOT NULL CHECK (length(nickname) BETWEEN 1 AND 16),
      color TEXT NOT NULL CHECK (color IN ('lavender', 'mint', 'peach'))
    );
    CREATE TABLE monster_statistics (
      id INTEGER PRIMARY KEY REFERENCES monster_profile(id) ON DELETE CASCADE,
      fullness INTEGER NOT NULL CHECK (fullness BETWEEN 0 AND 100),
      happiness INTEGER NOT NULL CHECK (happiness BETWEEN 0 AND 100),
      cleanliness INTEGER NOT NULL CHECK (cleanliness BETWEEN 0 AND 100),
      energy INTEGER NOT NULL CHECK (energy BETWEEN 0 AND 100)
    );
    CREATE TABLE player_progression (
      id INTEGER PRIMARY KEY REFERENCES player_profile(id) ON DELETE CASCADE,
      coins INTEGER NOT NULL CHECK (coins >= 0),
      xp INTEGER NOT NULL CHECK (xp >= 0)
    );
    CREATE TABLE save_data (
      id INTEGER PRIMARY KEY REFERENCES player_profile(id) ON DELETE CASCADE,
      last_interaction_at INTEGER NOT NULL CHECK (last_interaction_at >= 0),
      last_room TEXT NOT NULL CHECK (last_room IN ('living-room', 'kitchen', 'bathroom', 'bedroom', 'playground'))
    );
  `,
  `
    ALTER TABLE save_data
      ADD COLUMN music_muted INTEGER NOT NULL DEFAULT 0 CHECK (music_muted IN (0, 1));
  `,
];

export async function migrateDatabase(database: Database) {
  await database.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  await database.transaction(async (transaction) => {
    const version = (await transaction.first<{ user_version: number }>('PRAGMA user_version'))?.user_version ?? 0;
    if (version > migrations.length) throw new Error('This save requires a newer version of the game');

    for (const [index, sql] of migrations.entries()) {
      if (version <= index) {
        await transaction.exec(sql);
        await transaction.exec(`PRAGMA user_version = ${index + 1}`);
      }
    }
  });
}
