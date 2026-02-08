import { create } from "zustand";

export type StudyEvent = {
  id: string;
  confidence: number; // 1-4
  timeSpentMS: number;
  timestamp: number;
};

type ProgressState = {
  events: StudyEvent[];
  currentCardIndex: number;
  addEvent: (confidence: number, timeSpentMS: number) => void;
  clear: () => void;
  nextCard: () => void;
  resetDeck: () => void;
};

export const useProgressStore = create<ProgressState>((set) => ({
  events: [],
  currentCardIndex: 0,
  addEvent: (confidence: number, timeSpentMS: number) =>
    set((state) => ({
      events: [
        ...state.events,
        {
          id: String(Date.now()),
          confidence,
          timeSpentMS,
          timestamp: Date.now(),
        },
      ],
    })),
  clear: () => set({ events: [], currentCardIndex: 0 }),
  nextCard: () =>
    set((state) => ({ currentCardIndex: state.currentCardIndex + 1 })),
  resetDeck: () => set({ currentCardIndex: 0 }),
}));

export default useProgressStore;
