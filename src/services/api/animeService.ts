import apiClient from "./apiClient";
import { ApiResponse } from "@/types/api";
import { Anime, HomeResponse, UnlimitedResponse, ServerUrlResponse } from "@/types/anime";
import { ScheduleDay } from "@/types/schedule";

export const animeService = {
  getHome: async () => {
    const { data } = await apiClient.get<ApiResponse<HomeResponse>>("/hang/home");
    return data;
  },

  getSchedule: async () => {
    const { data } = await apiClient.get<ApiResponse<{ data: ScheduleDay[] }>>(
      "/hang/schedule"
    );
    return data;
  },

  searchAnime: async (query: string) => {
    const { data } = await apiClient.get<ApiResponse<Anime[]>>(
      `/hang/search?query=${encodeURIComponent(query)}`
    );
    return data;
  },

  getAnimeDetail: async (slug: string) => {
    const { data } = await apiClient.get<ApiResponse<Anime>>(
      `/hang/anime?slug=${encodeURIComponent(slug)}`
    );
    return data;
  },

  getUnlimited: async () => {
    const { data } = await apiClient.get<ApiResponse<UnlimitedResponse>>("/hang/unlimited");
    return data;
  },

  getEpisode: async (episodeId: string) => {
    const { data } = await apiClient.get<ApiResponse<Anime>>(
      `/hang/episode?episodeId=${encodeURIComponent(episodeId)}`
    );
    return data;
  },

  getServer: async (serverId: string) => {
    const { data } = await apiClient.get<ApiResponse<ServerUrlResponse>>(
      `/hang/server?serverId=${encodeURIComponent(serverId)}`
    );
    return data;
  },
};
