export interface ScheduleDay {
  day: string;
  anime_list: ScheduleAnimeItem[];
}

export interface ScheduleAnimeItem {
  title: string;
  slug: string;
  url: string;
  poster: string;
}
