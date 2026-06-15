import apiClient from "./apiClient";
import { ApiResponse } from "@/types/api";
import { ScheduleDay } from "@/types/schedule";

export const scheduleService = {
  getSchedule: async () => {
    const { data } = await apiClient.get<ApiResponse<{ data: ScheduleDay[] }>>(
      "/hang/schedule"
    );
    return data;
  },
};
