import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEY } from "@/constants";

interface ThemeState {
  theme: "dark" | "light"; // Although only dark is specified, preparing for future expansion.
  setTheme: (theme: "dark" | "light") => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "dark", // Default to dark as per spec
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: `${STORAGE_KEY}-theme`,
    }
  )
);
