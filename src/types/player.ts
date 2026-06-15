export interface PlayerSettings {
  preferredQuality: string;
  playbackSpeed: number;
  volume: number;
  autoNext: boolean;
  autoPlay: boolean;
}

export const defaultPlayerSettings: PlayerSettings = {
  preferredQuality: "1080p",
  playbackSpeed: 1,
  volume: 0.8,
  autoNext: true,
  autoPlay: true,
};
