import { create } from 'zustand';

export const useGoalStore = create((set) => ({
  todayGoals: [],
  completeGoal: (id: string) => set((state: any) => ({})),
}));
