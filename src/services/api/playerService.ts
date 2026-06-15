import apiClient from "./apiClient";
import { ApiResponse } from "@/types/api";
import { ServerUrlResponse } from "@/types/anime";

export const playerService = {
  getStreamingServer: async (serverId: string) => {
    const { data } = await apiClient.get<ApiResponse<ServerUrlResponse>>(
      `/hang/server?serverId=${encodeURIComponent(serverId)}`
    );
    return data;
  },
};
