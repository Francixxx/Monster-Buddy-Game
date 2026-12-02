import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

import type { Database, SqlConnection } from './database';
import { createSaveRepository } from '../repositories/saveRepository';

function connect(database: SQLiteDatabase): SqlConnection {
  return {
    exec: (sql) => database.execAsync(sql),
    async run(sql, ...bindings) { await database.runAsync(sql, bindings); },
    first: (sql, ...bindings) => database.getFirstAsync(sql, bindings),
  };
}

export async function openSaveRepository() {
  const sqlite = await openDatabaseAsync('my-little-monster.db');
  const database: Database = {
    ...connect(sqlite),
    // This connection stays private to the repository. The store queues every write.
    transaction: (task) => sqlite.withTransactionAsync(() => task(connect(sqlite))),
  };

  try {
    const repository = await createSaveRepository(database);
    const save = await repository.load();
    return { repository, save };
  } catch (error) {
    await sqlite.closeAsync();
    throw error;
  }
}
