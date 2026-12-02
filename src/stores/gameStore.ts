import { useStore } from 'zustand';

import { openSaveRepository } from '../database/native';
import { createGameStore } from './createGameStore';

export const gameStore = createGameStore(openSaveRepository);
type State = ReturnType<typeof gameStore.getState>;

export function useGame<T>(selector: (state: State) => T) {
  return useStore(gameStore, selector);
}
