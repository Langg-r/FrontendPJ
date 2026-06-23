export interface DownloadQuality {
  title: string;
  size: string;
  urls: { title: string; url: string }[];
}

export interface Anime {
  title: string;
  poster: string;
  animeId: string;
  href: string;
  score?: string;
  status?: string;
  episodes?: number;
  releaseDay?: string;
  latestReleaseDate?: string;
  lastReleaseDate?: string;
  releaseTime?: string;
  alternativeTitle?: string;
  banner?: string;
  synopsis?: string | { paragraphs?: string[]; connections?: string[] };
  genres?: string[];
  studio?: string;
  type?: string;
  releaseDate?: string;
  totalEpisodes?: number;
  views?: string;
  genreList?: GenreItem[];
  episodeList?: ApiEpisode[];
  server?: ServerInfo;
  defaultStreamingUrl?: string;
  downloadUrl?: { qualities: DownloadQuality[] };
  nextEpisode?: EpisodeNav | null;
  prevEpisode?: EpisodeNav | null;
  episodeId?: string;
}

export interface GenreItem {
  title: string;
  genreId: string;
  href: string;
}

export interface ApiEpisode {
  title: string;
  eps: number;
  episodeId: string;
  date: string;
  href: string;
}

export interface EpisodeNav {
  title: string;
  episodeId: string;
  href: string;
}

export interface ServerInfo {
  qualities: Quality[];
}

export interface Quality {
  title: string;
  serverList: ServerItem[];
}

export interface ServerItem {
  title: string;
  serverId: string;
  href: string;
}

export interface HomeResponse {
  ongoing: {
    animeList: Anime[];
  };
  completed: {
    animeList: Anime[];
  };
  recommendedAnimeList?: Anime[];
}

export interface UnlimitedResponse {
  data: {
    list: {
      startWith: string;
      animeList: Anime[];
    }[];
  };
}

export interface ServerUrlResponse {
  data: {
    url: string;
  };
}
