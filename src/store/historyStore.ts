import { create } from "zustand";
import { persist } from "zustand/middleware";
import { WatchHistory } from "@/types/history";
import { STORAGE_KEY } from "@/constants";

interface HistoryState {
  history: WatchHistory[];
  addOrUpdateHistory: (entry: WatchHistory) => void;
  removeHistory: (animeId: string) => void;
  getHistory: (animeId: string) => WatchHistory | undefined;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      history: [],
      addOrUpdateHistory: (newEntry) =>
        set((state) => {
          const existingIndex = state.history.findIndex(
            (entry) => entry.animeId === newEntry.animeId
          );

          if (existingIndex > -1) {
            const updatedHistory = [...state.history];
            updatedHistory[existingIndex] = { ...newEntry, watchedAt: Date.now() };
            return { history: updatedHistory };
          } else {
            return { history: [{ ...newEntry, watchedAt: Date.now() }, ...state.history] };
          }
        }),
      removeHistory: (animeId) =>
        set((state) => ({
          history: state.history.filter((entry) => entry.animeId !== animeId),
        })),
      getHistory: (animeId) =>
        get().history.find((entry) => entry.animeId === animeId),
    }),
    {
      name: `${STORAGE_KEY}-history`,
    }
  )
);
