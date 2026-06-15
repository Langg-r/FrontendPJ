import { Anime } from "@/types/anime";

export const mockAnimeData: Anime = {
  title: "One Piece",
  poster: "https://placehold.co/300x450/1a1a1a/4F7CFF?text=One+Piece",
  animeId: "one-piece",
  href: "/anime/one-piece",
  alternativeTitle: "Wan Pīsu",
  synopsis: "Join Monkey D. Luffy and his pirate crew on their quest to find the ultimate treasure, the One Piece. This is a longer synopsis to test the expandable feature.",
  score: "9.2",
  status: "Ongoing",
  episodes: 1100,
  views: "1.5M",
  genreList: [
    { title: "Action", genreId: "action", href: "/genres/action" },
    { title: "Adventure", genreId: "adventure", href: "/genres/adventure" },
    { title: "Fantasy", genreId: "fantasy", href: "/genres/fantasy" },
    { title: "Shounen", genreId: "shounen", href: "/genres/shounen" },
    { title: "Superpower", genreId: "superpower", href: "/genres/superpower" },
  ],
  episodeList: [
    {
      title: "One Piece Episode 1 Subtitle Indonesia",
      eps: 1,
      episodeId: "wpoiec-episode-1-sub-indo",
      date: "1 Januari,2021",
      href: "/anime/episode/wpoiec-episode-1-sub-indo",
    },
    {
      title: "One Piece Episode 2 Subtitle Indonesia",
      eps: 2,
      episodeId: "wpoiec-episode-2-sub-indo",
      date: "1 Januari,2021",
      href: "/anime/episode/wpoiec-episode-2-sub-indo",
    },
    {
      title: "One Piece Episode 3 Subtitle Indonesia",
      eps: 3,
      episodeId: "wpoiec-episode-3-sub-indo",
      date: "1 Januari,2021",
      href: "/anime/episode/wpoiec-episode-3-sub-indo",
    },
    {
      title: "One Piece Episode 4 Subtitle Indonesia",
      eps: 4,
      episodeId: "wpoiec-episode-4-sub-indo",
      date: "1 Januari,2021",
      href: "/anime/episode/wpoiec-episode-4-sub-indo",
    },
  ],
};
