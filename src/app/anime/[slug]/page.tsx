"use client";

import { use, useState, useMemo } from "react";
import { useAnimeDetail } from "@/hooks/useAnimeQueries";
import { useFavoriteStore } from "@/store/favoriteStore";
import { Anime, ApiEpisode } from "@/types/anime";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { EpisodeCard } from "@/components/EpisodeCard";
import { AnimeCardSkeleton } from "@/components/Skeletons";
import { EmptyState } from "@/components/EmptyState";
import { formatSynopsis } from "@/lib/utils";
import {
  Play,
  Star,
  Share2,
  Eye,
  Grid,
  List,
  Search,
} from "lucide-react";

interface MappedEpisode {
  id: string;
  episodeNumber: number;
  title: string;
  thumbnail: string;
  releaseDate: string;
  views: string;
}

function mapApiEpisodes(episodes: ApiEpisode[], poster: string): MappedEpisode[] {
  return episodes.map((ep) => ({
    id: ep.episodeId,
    episodeNumber: ep.eps,
    title: ep.title,
    thumbnail: poster,
    releaseDate: ep.date,
    views: "",
  }));
}

export default function AnimeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { data: anime, isLoading, error, refetch } = useAnimeDetail(slug);
  const { addFavorite, removeFavorite, isFavorite } = useFavoriteStore();

  const [episodeView, setEpisodeView] = useState<"grid" | "list">("grid");
  const [episodeSort, setEpisodeSort] = useState<"asc" | "desc">("asc");
  const [episodeSearch, setEpisodeSearch] = useState("");

  const animeId = anime?.animeId || "";
  const isFav = anime ? isFavorite(animeId) : false;

  const mappedEpisodes = useMemo(() => {
    if (!anime?.episodeList) return [];
    return mapApiEpisodes(anime.episodeList, anime.poster);
  }, [anime]);

  const filteredEpisodes = useMemo(() => {
    if (!episodeSearch) return mappedEpisodes;
    const q = episodeSearch.toLowerCase();
    return mappedEpisodes.filter(
      (ep) =>
        ep.title.toLowerCase().includes(q) ||
        ep.episodeNumber.toString().includes(q)
    );
  }, [mappedEpisodes, episodeSearch]);

  const sortedEpisodes = useMemo(() => {
    return [...filteredEpisodes].sort((a, b) =>
      episodeSort === "asc"
        ? a.episodeNumber - b.episodeNumber
        : b.episodeNumber - a.episodeNumber
    );
  }, [filteredEpisodes, episodeSort]);

  const genres = anime?.genreList?.map((g) => g.title) || [];

  const handleToggleFavorite = () => {
    if (!anime) return;
    if (isFav) {
      removeFavorite(animeId);
    } else {
      addFavorite({
        animeId,
        title: anime.title || "",
        poster: anime.poster || "",
        score: anime.score,
        status: anime.status,
        addedAt: Date.now(),
      });
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: anime?.title || "Anime",
          text: `Check out ${anime?.title} on AnimeWatch.app`,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  if (error) {
    return (
      <div className="container px-4 py-8">
        <EmptyState
          title="Failed to Load Anime"
          description="There was an error loading this anime. Please try again."
          action={
            <Button onClick={() => refetch()} className="bg-primary hover:bg-primary/90">
              Retry
            </Button>
          }
        />
      </div>
    );
  }

  if (isLoading || !anime) {
    return (
      <div className="space-y-8">
        <div className="relative w-full h-[60vh] bg-foreground/15 animate-pulse" />
        <div className="container px-4 space-y-6">
          <div className="h-8 w-64 bg-foreground/15 rounded animate-pulse" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <AnimeCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const firstEpisodeId = mappedEpisodes.length > 0 ? mappedEpisodes[mappedEpisodes.length - 1].id : "";

  return (
    <div className="space-y-8 pb-8">
      <div className="relative w-full h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src={anime.poster || "/placeholder-banner.svg"}
          alt={anime.title || "Anime"}
          fill
          sizes="100vw"
          className="object-cover"
          preload
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container max-w-7xl">
            <div className="flex flex-col md:flex-row gap-6">
<div className="relative w-48 h-72 flex-shrink-0 rounded-lg overflow-hidden shadow-2xl hidden md:block">
                  <Image
                    src={anime.poster || "/placeholder-anime.svg"}
                    alt={anime.title || "Anime"}
                    fill
                    sizes="(max-width: 768px) 100vw, 192px"
                    className="object-cover"
                  />
                </div>

              <div className="flex-1">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 drop-shadow-lg">
                  {anime.title}
                </h1>

                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {anime.score && (
                    <Badge className="bg-primary/90 hover:bg-primary flex items-center gap-1">
                      <Star className="w-3 h-3 fill-white" />
                      {anime.score}
                    </Badge>
                  )}
                  {anime.status && (
                    <Badge variant="neutral" className="border-white text-foreground">
                      {anime.status}
                    </Badge>
                  )}
                  {anime.episodes != null && (
                    <Badge variant="neutral">{anime.episodes} Episodes</Badge>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {genres.map((genre) => (
                    <Link
                      key={genre}
                      href={`/genres/${encodeURIComponent(genre.toLowerCase())}`}
                    >
                      <Badge
                        variant="neutral"
                        className="border-border text-foreground/80 hover:bg-white/10 cursor-pointer"
                      >
                        {genre}
                      </Badge>
                    </Link>
                  ))}
                </div>

                {formatSynopsis(anime.synopsis) && (
                  <p className="text-foreground text-sm line-clamp-3 mb-4 whitespace-pre-line">
                    {formatSynopsis(anime.synopsis)}
                  </p>
                )}

                <div className="flex gap-3">
                  <Link href={firstEpisodeId ? `/watch/${firstEpisodeId}?anime=${slug}` : "#"} passHref>
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-foreground font-bold"
                    >
                      <Play className="w-5 h-5 mr-2 fill-white" />
                      Watch Now
                    </Button>
                  </Link>
                  <Button
                    size="lg"
                    variant="neutral"
                    className={`border-white text-foreground hover:bg-white/10 ${
                      isFav ? "bg-primary/20" : ""
                    }`}
                    onClick={handleToggleFavorite}
                  >
                    <Star
                      className={`w-5 h-5 mr-2 ${isFav ? "fill-white" : ""}`}
                    />
                    {isFav ? "Favorited" : "Add to Favorites"}
                  </Button>
                  <Button
                    size="lg"
                    variant="neutral"
                    className="border-white text-foreground hover:bg-white/10"
                    onClick={handleShare}
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">Episodes</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search episodes..."
                value={episodeSearch}
                onChange={(e) => setEpisodeSearch(e.target.value)}
                className="pl-10 w-64 bg-secondary-background border-border text-foreground placeholder:text-gray-500"
              />
            </div>
            <Button
              variant="neutral"
              size="sm"
              onClick={() => setEpisodeSort(episodeSort === "asc" ? "desc" : "asc")}
              className="border-border text-foreground hover:bg-main hover:text-main-foreground"
            >
              {episodeSort === "asc" ? "Oldest First" : "Newest First"}
            </Button>
            <div className="flex gap-1 border border-border rounded-md">
              <Button
                variant={episodeView === "grid" ? "default" : "noShadow"}
                size="sm"
                onClick={() => setEpisodeView("grid")}
                className={episodeView === "grid" ? "bg-primary hover:bg-primary/90" : ""}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={episodeView === "list" ? "default" : "noShadow"}
                size="sm"
                onClick={() => setEpisodeView("list")}
                className={episodeView === "list" ? "bg-primary hover:bg-primary/90" : ""}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {sortedEpisodes.length > 0 ? (
          episodeView === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {sortedEpisodes.map((episode) => (
                <EpisodeCard
                  key={episode.id}
                  episode={episode}
                  animeSlug={slug}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {sortedEpisodes.map((episode) => (
                <EpisodeCard
                  key={episode.id}
                  episode={episode}
                  animeSlug={slug}
                />
              ))}
            </div>
          )
        ) : episodeSearch ? (
          <EmptyState
            title="No Episodes Found"
            description={`No episodes match "${episodeSearch}"`}
            action={
              <Button
                onClick={() => setEpisodeSearch("")}
                className="bg-primary hover:bg-primary/90"
              >
                Clear Search
              </Button>
            }
          />
        ) : (
          <EmptyState
            title="No Episodes Available"
            description="Episodes will appear here when they are available."
          />
        )}
      </div>
    </div>
  );
}
