"use client";

import { useState } from "react";
import { useHomeAnime } from "@/hooks/useAnimeQueries";
import { HeroBanner } from "@/components/HeroBanner";
import { AnimeCard } from "@/components/AnimeCard";
import { ContinueWatchingCard } from "@/components/ContinueWatchingCard";
import { HeroBannerSkeleton, GridSkeleton } from "@/components/Skeletons";
import { EmptyState } from "@/components/EmptyState";
import { useHistoryStore } from "@/store/historyStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { mockGenreData } from "@/mocks/genre.mock";

export default function HomePage() {
  const { data: homeData, isLoading, error, refetch } = useHomeAnime();
  const { history } = useHistoryStore();

  if (error) {
    return (
      <div className="container p-6">
        <EmptyState
          title="Failed to Load Anime"
          description="There was an error loading the anime list. Please try again."
          action={
            <Button onClick={() => refetch()}>
              Retry
            </Button>
          }
        />
      </div>
    );
  }

  const ongoingAnime = homeData?.ongoing?.animeList || [];
  const completedAnime = homeData?.completed?.animeList || [];
  const featuredAnime = ongoingAnime[0] || completedAnime[0];

  return (
    <div className="space-y-10 pb-4 sm:space-y-14">
      {isLoading ? (
        <HeroBannerSkeleton />
      ) : featuredAnime ? (
        <HeroBanner
          anime={featuredAnime}
          firstEpisodeId={featuredAnime.episodeList?.[0]?.episodeId}
        />
      ) : null}

      <section className="container px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-heading tracking-tight">Genres</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {mockGenreData.slice(0, 12).map((genre) => (
            <Link
              key={genre}
              href={`/genres/${encodeURIComponent(genre.toLowerCase())}`}
            >
              <Badge
                variant="neutral"
                className="nb-press cursor-pointer px-3 py-1.5 text-xs sm:text-sm"
              >
                {genre}
              </Badge>
            </Link>
          ))}
        </div>
      </section>

      {history.length > 0 && (
        <section className="container px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-heading tracking-tight sm:text-xl">Continue Watching</h2>
            <Link href="/history">
              <Button size="sm" variant="noShadow">
                View All <ChevronRight className="size-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {history.slice(0, 4).map((entry) => (
              <ContinueWatchingCard key={entry.animeId} history={entry} />
            ))}
          </div>
        </section>
      )}

      <section className="container px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-heading tracking-tight sm:text-xl">Ongoing Anime</h2>
          <Link href="/anime?status=ongoing">
            <Button size="sm" variant="noShadow">
              View All <ChevronRight className="size-4" />
            </Button>
          </Link>
        </div>
        {isLoading ? (
          <GridSkeleton count={6} />
        ) : ongoingAnime.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {ongoingAnime.slice(0, 12).map((anime) => (
              <AnimeCard key={anime.animeId} anime={anime} />
            ))}
          </div>
        ) : (
          <EmptyState title="No ongoing anime found." description="Check back later for new releases!" />
        )}
      </section>

      <section className="container px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-heading tracking-tight sm:text-xl">Completed Anime</h2>
          <Link href="/anime?status=completed">
            <Button size="sm" variant="noShadow">
              View All <ChevronRight className="size-4" />
            </Button>
          </Link>
        </div>
        {isLoading ? (
          <GridSkeleton count={6} />
        ) : completedAnime.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {completedAnime.slice(0, 12).map((anime) => (
              <AnimeCard key={anime.animeId} anime={anime} />
            ))}
          </div>
        ) : (
          <EmptyState title="No completed anime found." description="Explore our ongoing series!" />
        )}
      </section>

      {homeData?.recommendedAnimeList && homeData.recommendedAnimeList.length > 0 && (
        <section className="container px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-lg font-heading tracking-tight sm:text-xl">Recommended Anime</h2>
          {isLoading ? (
            <GridSkeleton count={6} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {homeData.recommendedAnimeList.slice(0, 12).map((anime) => (
                <AnimeCard key={anime.animeId} anime={anime} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
