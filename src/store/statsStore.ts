import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEY } from "@/constants";

export interface UserStats {
  totalAnimeWatched: number;
  totalEpisodesWatched: number;
  totalWatchTime: number; // in seconds
}

interface StatsState {
  stats: UserStats;
  incrementAnimeWatched: () => void;
  incrementEpisodesWatched: () => void;
  addWatchTime: (timeInSeconds: number) => void;
}

export const useStatsStore = create<StatsState>()(
  persist(
    (set) => ({
      stats: {
        totalAnimeWatched: 0,
        totalEpisodesWatched: 0,
        totalWatchTime: 0,
      },
      incrementAnimeWatched: () =>
        set((state) => ({
          stats: { ...state.stats, totalAnimeWatched: state.stats.totalAnimeWatched + 1 },
        })),
      incrementEpisodesWatched: () =>
        set((state) => ({
          stats: { ...state.stats, totalEpisodesWatched: state.stats.totalEpisodesWatched + 1 },
        })),
      addWatchTime: (timeInSeconds) =>
        set((state) => ({
          stats: { ...state.stats, totalWatchTime: state.stats.totalWatchTime + timeInSeconds },
        })),
    }),
    {
      name: `${STORAGE_KEY}-stats`,
    }
  )
);
