import assert from 'node:assert/strict';
import test from 'node:test';

import { adoptMonster, getMonsterMood, petMonster, starterCoins, validateSave, visitRoom } from '../src/engine/game';

test('adoption seeds a named monster, four meters and starter coins', () => {
  const save = adoptMonster({ nickname: '  Plum  ', color: 'peach' }, 1000);
  assert.deepEqual(save.monster, { nickname: 'Plum', color: 'peach' });
  assert.equal(save.coins, starterCoins);
  assert.deepEqual(save.stats, { fullness: 86, happiness: 82, cleanliness: 94, energy: 76 });
  assert.equal(save.lastRoom, 'living-room');
  assert.equal(save.adoptedAt, save.lastInteractionAt);
  assert.equal(adoptMonster({ nickname: ' ', color: 'lavender' }, 1000).monster.nickname, 'Mochi');
});

test('petting caps happiness and keeps interaction time monotonic', () => {
  const save = adoptMonster({ nickname: 'Mochi', color: 'lavender' }, 1000);
  const almostFull = { ...save, stats: { ...save.stats, happiness: 99 } };
  const petted = petMonster(almostFull, 999);
  assert.equal(petted.stats.happiness, 100);
  assert.equal(petted.lastInteractionAt, 1000);
  assert.equal(almostFull.stats.happiness, 99);
  assert.equal(petted.coins, save.coins);
  assert.equal(petMonster(petted, 1100).lastInteractionAt, 1100);
});

test('room and mood derive from saved data', () => {
  const save = adoptMonster({ nickname: 'Mochi', color: 'lavender' }, 1000);
  assert.equal(visitRoom(save, 'living-room'), save);
  assert.equal(visitRoom(save, 'kitchen').lastRoom, 'kitchen');
  assert.equal(getMonsterMood(save.stats), 'idle');
  assert.equal(getMonsterMood({ ...save.stats, energy: 5 }), 'sleeping');
  assert.equal(getMonsterMood({ ...save.stats, fullness: 8 }), 'hungry');
  assert.equal(getMonsterMood({ ...save.stats, happiness: 4 }), 'sad');
});

test('save validation rejects invalid bounds or timestamps', () => {
  const save = adoptMonster({ nickname: 'Mochi', color: 'lavender' }, 1000);
  assert.throws(() => validateSave({ ...save, coins: -1 }), /Invalid/);
  assert.throws(() => validateSave({ ...save, stats: { ...save.stats, energy: 101 } }), /Invalid/);
  assert.throws(() => validateSave({ ...save, lastInteractionAt: 999 }), /Invalid/);
  assert.throws(() => validateSave({ ...save, monster: { ...save.monster, nickname: '' } }), /Invalid/);
});
