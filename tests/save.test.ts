import assert from 'node:assert/strict';
import { mkdtemp, rm, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';

import type { Database, SqlConnection } from '../src/database/database';
import { adoptMonster, petMonster, visitRoom } from '../src/engine/game';
import { createSaveRepository } from '../src/repositories/saveRepository';
import { createGameStore } from '../src/stores/createGameStore';
import type { GameSave } from '../src/types/game';

function connect(sqlite: DatabaseSync): Database {
  const connection: SqlConnection = {
    async exec(sql) { sqlite.exec(sql); },
    async run(sql, ...bindings) { sqlite.prepare(sql).run(...bindings); },
    async first<T>(sql: string, ...bindings: (number | string | null)[]) {
      return (sqlite.prepare(sql).get(...bindings) as T | undefined) ?? null;
    },
  };

  return {
    ...connection,
    async transaction(task) {
      sqlite.exec('BEGIN');
      try {
        await task(connection);
        sqlite.exec('COMMIT');
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
  };
}

test('SQLite migrates, atomically saves, and reloads from a reopened database', async (t) => {
  const folder = await mkdtemp(join(tmpdir(), 'mochi-save-'));
  const file = join(folder, 'save.db');
  t.after(async () => {
    await Promise.all([file, `${file}-wal`, `${file}-shm`].map((path) => rm(path, { force: true })));
    await rmdir(folder);
  });
  const original = adoptMonster({ nickname: 'Pip', color: 'mint' }, 1000);
  const latest = { ...visitRoom(petMonster(original, 1500), 'bedroom'), musicMuted: true };

  const initial = new DatabaseSync(file);
  try {
    const repository = await createSaveRepository(connect(initial));
    assert.equal(await repository.load(), null);
    await repository.save(original);
    await repository.save(latest);

    initial.exec(`CREATE TRIGGER fail_save BEFORE UPDATE ON save_data BEGIN SELECT RAISE(ABORT, 'forced failure'); END;`);
    const interrupted = visitRoom(petMonster(latest, 1600), 'kitchen');
    await assert.rejects(repository.save(interrupted), /forced failure/);
    assert.deepEqual(await repository.load(), latest);
  } finally {
    initial.close();
  }

  const reopened = new DatabaseSync(file);
  try {
    assert.deepEqual(await (await createSaveRepository(connect(reopened))).load(), latest);
    assert.equal(reopened.prepare('PRAGMA user_version').get()?.user_version, 2);
  } finally {
    reopened.close();
  }
});

test('version-one saves keep their progress and default to music on', async () => {
  const sqlite = new DatabaseSync(':memory:');
  try {
    const original = visitRoom(adoptMonster({ nickname: 'Pip', color: 'mint' }, 1000), 'kitchen');
    const database = connect(sqlite);
    const repository = await createSaveRepository(database);
    await repository.save(original);
    sqlite.exec('ALTER TABLE save_data DROP COLUMN music_muted; PRAGMA user_version = 1;');

    const migrated = await createSaveRepository(database);
    assert.deepEqual(await migrated.load(), original);
    assert.equal(sqlite.prepare('PRAGMA user_version').get()?.user_version, 2);
  } finally {
    sqlite.close();
  }
});

test('SQLite reports a partially populated save', async () => {
  const sqlite = new DatabaseSync(':memory:');
  try {
    const repository = await createSaveRepository(connect(sqlite));
    sqlite.exec('INSERT INTO player_profile VALUES (1, 1000)');
    await assert.rejects(repository.load(), /Invalid local game save/);
  } finally {
    sqlite.close();
  }
});

test('autosave serializes rapid changes and retries the latest snapshot', async () => {
  let persisted: GameSave | null = null;
  let rejectWrites = false;
  let delayedWrite: (() => void) | undefined;
  let delayNext = false;
  const store = createGameStore(async () => ({
    save: null,
    repository: {
      async load() { return persisted; },
      async save(snapshot) {
        if (rejectWrites) throw new Error('Disk unavailable');
        if (delayNext) {
          delayNext = false;
          await new Promise<void>((resolve) => { delayedWrite = resolve; });
        }
        persisted = snapshot;
      },
    },
  }), () => 1000);

  await store.getState().initialize();
  rejectWrites = true;
  assert.equal(await store.getState().adopt({ nickname: 'Pip', color: 'peach' }), false);
  assert.equal(store.getState().save, null);
  rejectWrites = false;
  assert.equal(await store.getState().adopt({ nickname: 'Pip', color: 'peach' }), true);
  assert.equal(store.getState().save?.stats.happiness, 85);

  delayNext = true;
  store.getState().pet();
  await Promise.resolve();
  assert.ok(delayedWrite);
  store.getState().visit('kitchen');
  store.getState().toggleMusic();
  store.getState().visit('playground');
  delayedWrite();
  assert.equal(await store.getState().flush(), true);
  assert.deepEqual(persisted, store.getState().save);
  assert.equal(store.getState().save?.lastRoom, 'playground');
  assert.equal(store.getState().save?.musicMuted, true);

  rejectWrites = true;
  store.getState().visit('bedroom');
  assert.equal(await store.getState().flush(), false);
  assert.equal(store.getState().saveFailed, true);
  rejectWrites = false;
  assert.equal(await store.getState().flush(), true);
  assert.equal(store.getState().saveFailed, false);
  assert.deepEqual(persisted, store.getState().save);
});
