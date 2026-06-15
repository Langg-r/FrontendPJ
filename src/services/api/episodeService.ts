import apiClient from "./apiClient";
import { ApiResponse } from "@/types/api";
import { Anime } from "@/types/anime";

export const episodeService = {
  getEpisodeDetail: async (episodeId: string) => {
    const { data } = await apiClient.get<ApiResponse<Anime>>(
      `/hang/episode?episodeId=${encodeURIComponent(episodeId)}`
    );
    return data;
  },
};
