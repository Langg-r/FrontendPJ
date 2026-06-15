import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FavoriteAnime } from "@/types/favorites";
import { STORAGE_KEY } from "@/constants";

interface FavoriteState {
  favorites: FavoriteAnime[];
  addFavorite: (anime: FavoriteAnime) => void;
  removeFavorite: (animeId: string) => void;
  isFavorite: (animeId: string) => boolean;
  favoriteCount: () => number;
}

export const useFavoriteStore = create<FavoriteState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (anime) =>
        set((state) => ({
          favorites: [...state.favorites, { ...anime, addedAt: Date.now() }],
        })),
      removeFavorite: (animeId) =>
        set((state) => ({
          favorites: state.favorites.filter((fav) => fav.animeId !== animeId),
        })),
      isFavorite: (animeId) =>
        get().favorites.some((fav) => fav.animeId === animeId),
      favoriteCount: () => get().favorites.length,
    }),
    {
      name: `${STORAGE_KEY}-favorites`,
    }
  )
);
