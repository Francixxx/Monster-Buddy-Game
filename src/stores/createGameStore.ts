import { createStore } from 'zustand/vanilla';

import { adoptMonster, petMonster, visitRoom } from '../engine/game';
import type { SaveRepository } from '../repositories/saveRepository';
import type { Adoption, GameSave, Room } from '../types/game';

type OpenRepository = () => Promise<{ repository: SaveRepository; save: GameSave | null }>;

interface GameState {
  status: 'loading' | 'ready' | 'error';
  save: GameSave | null;
  saveFailed: boolean;
  initialize(): Promise<void>;
  adopt(adoption: Adoption): Promise<boolean>;
  pet(): void;
  visit(room: Room): void;
  toggleMusic(): void;
  flush(): Promise<boolean>;
}

export function createGameStore(openRepository: OpenRepository, clock = Date.now) {
  let repository: SaveRepository | undefined;
  let persisted: GameSave | null = null;
  let initializing: Promise<void> | undefined;
  let adopting: Promise<boolean> | undefined;
  let writing: Promise<boolean> | undefined;

  return createStore<GameState>()((set, get) => {
    async function writePending() {
      let snapshot = get().save;
      while (repository && snapshot && snapshot !== persisted) {
        try {
          await repository.save(snapshot);
          persisted = snapshot;
          set({ saveFailed: false });
        } catch {
          set({ saveFailed: true });
          return false;
        }
        snapshot = get().save;
      }
      return true;
    }

    function update(save: GameSave) {
      set({ save });
      void get().flush();
    }

    return {
      status: 'loading',
      save: null,
      saveFailed: false,
      initialize() {
        if (repository) return Promise.resolve();
        if (!initializing) {
          set({ status: 'loading' });
          initializing = openRepository().then((opened) => {
            repository = opened.repository;
            persisted = opened.save;
            set({ status: 'ready', save: opened.save });
          }, () => set({ status: 'error' })).finally(() => { initializing = undefined; });
        }
        return initializing;
      },
      adopt(adoption) {
        const activeRepository = repository;
        if (!activeRepository || get().save) return Promise.resolve(false);
        if (!adopting) {
          const now = clock();
          const snapshot = petMonster(adoptMonster(adoption, now), now);
          adopting = activeRepository.save(snapshot).then(() => {
            persisted = snapshot;
            set({ save: snapshot, saveFailed: false });
            return true;
          }, () => {
            set({ saveFailed: true });
            return false;
          }).finally(() => { adopting = undefined; });
        }
        return adopting;
      },
      pet() {
        const save = get().save;
        if (save) update(petMonster(save, clock()));
      },
      visit(room) {
        const save = get().save;
        if (!save) return;
        const snapshot = visitRoom(save, room);
        if (snapshot !== save) update(snapshot);
      },
      toggleMusic() {
        const save = get().save;
        if (save) update({ ...save, musicMuted: !save.musicMuted });
      },
      flush() {
        if (!writing) {
          writing = Promise.resolve().then(writePending).then((saved) => {
            writing = undefined;
            const pending = get().save;
            return saved && pending && pending !== persisted ? get().flush() : saved;
          });
        }
        return writing;
      },
    };
  });
}
