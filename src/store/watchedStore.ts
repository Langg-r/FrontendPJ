import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Episode } from "@/types/episode";
import { STORAGE_KEY } from "@/constants";

interface WatchedState {
  watchedEpisodes: Record<string, Episode[]>; // animeId: [episodes]
  addWatchedEpisode: (animeId: string, episode: Episode) => void;
  isEpisodeWatched: (animeId: string, episodeId: string) => boolean;
}

export const useWatchedStore = create<WatchedState>()(
  persist(
    (set, get) => ({
      watchedEpisodes: {},
      addWatchedEpisode: (animeId, episode) =>
        set((state) => {
          const currentWatched = state.watchedEpisodes[animeId] || [];
          if (!currentWatched.some((ep) => ep.id === episode.id)) {
            return {
              watchedEpisodes: {
                ...state.watchedEpisodes,
                [animeId]: [...currentWatched, episode],
              },
            };
          }
          return state;
        }),
      isEpisodeWatched: (animeId, episodeId) => {
        const watched = get().watchedEpisodes[animeId];
        return watched ? watched.some((ep) => ep.id === episodeId) : false;
      },
    }),
    {
      name: `${STORAGE_KEY}-watched`,
    }
  )
);
