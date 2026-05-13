import { create } from 'zustand';

export const useUserStore = create((set) => ({
  profile: null,
  currentWorld: '1',
  setWorld: (worldId: string) => set({ currentWorld: worldId }),
}));
