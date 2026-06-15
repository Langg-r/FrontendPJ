import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PlayerSettings } from "@/types/player";
import { STORAGE_KEY } from "@/constants";
import { PLAYER_CONFIG } from "@/constants";

interface PlayerState {
  settings: PlayerSettings;
  updateSettings: (newSettings: Partial<PlayerSettings>) => void;
}

const initialPlayerSettings: PlayerSettings = {
  preferredQuality: PLAYER_CONFIG.DEFAULT_QUALITY,
  playbackSpeed: PLAYER_CONFIG.DEFAULT_SPEED,
  volume: PLAYER_CONFIG.DEFAULT_VOLUME,
  autoNext: PLAYER_CONFIG.DEFAULT_AUTO_NEXT,
  autoPlay: PLAYER_CONFIG.DEFAULT_AUTO_PLAY,
};

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set) => ({
      settings: initialPlayerSettings,
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
    }),
    {
      name: `${STORAGE_KEY}-player-settings`,
    }
  )
);
