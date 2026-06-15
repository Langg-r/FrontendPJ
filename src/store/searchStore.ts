import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEY } from "@/constants";

interface SearchState {
  searchHistory: string[];
  trendingSearches: string[];
  addSearchTerm: (term: string) => void;
  clearSearchHistory: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set, get) => ({
      searchHistory: [],
      trendingSearches: ["One Piece", "Naruto", "Attack on Titan", "Jujutsu Kaisen", "Demon Slayer"],
      addSearchTerm: (term) =>
        set((state) => {
          const lowerCaseTerm = term.toLowerCase();
          if (!state.searchHistory.includes(lowerCaseTerm)) {
            return { searchHistory: [lowerCaseTerm, ...state.searchHistory].slice(0, 5) }; // Keep last 5
          }
          return state;
        }),
      clearSearchHistory: () => set({ searchHistory: [] }),
    }),
    {
      name: `${STORAGE_KEY}-search`,
    }
  )
);
