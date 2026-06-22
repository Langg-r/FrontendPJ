import { useQuery } from "@tanstack/react-query";
import { animeService } from "@/services/api/animeService";
import { Anime, HomeResponse } from "@/types/anime";
import { ScheduleDay } from "@/types/schedule";

export const useHomeAnime = () => {
  return useQuery({
    queryKey: ["homeAnime"],
    queryFn: async (): Promise<HomeResponse> => {
      const response = await animeService.getHome();
      return response.result;
    },
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
};

export const useSchedule = () => {
  return useQuery({
    queryKey: ["schedule"],
    queryFn: async (): Promise<ScheduleDay[]> => {
      const response = await animeService.getSchedule();
      return response.result.data;
    },
    staleTime: 10 * 60 * 1000,
    retry: 2,
  });
};

export const useSearchAnime = (query: string) => {
  return useQuery({
    queryKey: ["searchAnime", query],
    queryFn: async (): Promise<Anime[]> => {
      const response = await animeService.searchAnime(query);
      return response.result;
    },
    enabled: query.length > 0,
    staleTime: 2 * 60 * 1000,
    retry: 2,
  });
};

export const useAnimeDetail = (slug: string) => {
  return useQuery({
    queryKey: ["animeDetail", slug],
    queryFn: async (): Promise<Anime> => {
      const response = await animeService.getAnimeDetail(slug);
      return response.result;
    },
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
};

export const useEpisodeDetail = (episodeId: string) => {
  return useQuery({
    queryKey: ["episodeDetail", episodeId],
    queryFn: async (): Promise<Anime> => {
      const response = await animeService.getEpisode(episodeId);
      return response.result;
    },
    enabled: !!episodeId,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
};

export const useStreamingServer = (serverId: string) => {
  return useQuery({
    queryKey: ["streamingServer", serverId],
    queryFn: async (): Promise<string> => {
      const response = await animeService.getServer(serverId);
      return response.result.data.url;
    },
    enabled: !!serverId && serverId !== "default",
    staleTime: 5 * 60 * 1000,
    retry: 0,
  });
};

export const useUnlimitedAnime = () => {
  return useQuery({
    queryKey: ["unlimitedAnime"],
    queryFn: async (): Promise<Anime[]> => {
      const response = await animeService.getUnlimited();
      const lists = response.result.data.list;
      const allAnime: Anime[] = [];
      for (const group of lists) {
        for (const anime of group.animeList) {
          allAnime.push(anime);
        }
      }
      return allAnime;
    },
    staleTime: 10 * 60 * 1000,
    retry: 2,
  });
};
