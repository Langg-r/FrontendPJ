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
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { mockGenreData } from "@/mocks/genre.mock";

export default function HomePage() {
  const { data: homeData, isLoading, error, refetch } = useHomeAnime();
  const { history } = useHistoryStore();

  if (error) {
    return (
      <EmptyState
        title="Failed to Load Anime"
        description="There was an error loading the anime list. Please try again."
        action={
          <Button onClick={() => refetch()} className="bg-primary hover:bg-primary/90">
            Retry
          </Button>
        }
      />
    );
  }

  const ongoingAnime = homeData?.ongoing?.animeList || [];
  const completedAnime = homeData?.completed?.animeList || [];
  const featuredAnime = ongoingAnime[0] || completedAnime[0]; // Use first available anime for hero

  return (
    <div className="space-y-8">
      {isLoading ? (
        <HeroBannerSkeleton />
      ) : featuredAnime ? (
        <HeroBanner anime={featuredAnime} />
      ) : null}

      <section className="container px-4">
        <h2 className="text-lg font-semibold text-white mb-3">Genres</h2>
        <div className="flex flex-wrap gap-2">
          {mockGenreData.map((genre) => (
            <Link
              key={genre}
              href={`/genres/${encodeURIComponent(genre.toLowerCase())}`}
            >
              <button className="px-4 py-2 bg-card hover:bg-primary/20 border border-gray-700 hover:border-primary rounded-md text-sm text-gray-300 hover:text-white transition-colors">
                {genre}
              </button>
            </Link>
          ))}
        </div>
      </section>

      {history.length > 0 && (
        <section className="container px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Continue Watching</h2>
            <Link href="/history" className="text-sm text-primary flex items-center gap-1 hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {history.slice(0, 4).map((entry) => (
              <ContinueWatchingCard key={entry.animeId} history={entry} />
            ))}
          </div>
        </section>
      )}

      <section className="container px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Ongoing Anime</h2>
          <Link href="/anime?status=ongoing" className="text-sm text-primary flex items-center gap-1 hover:underline">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        {isLoading ? (
          <GridSkeleton count={6} />
        ) : ongoingAnime.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {ongoingAnime.slice(0, 12).map((anime) => (
              <AnimeCard key={anime.animeId} anime={anime} />
            ))}
          </div>
        ) : (
          <EmptyState title="No ongoing anime found." description="Check back later for new releases!" />
        )}
      </section>

      <section className="container px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Completed Anime</h2>
          <Link href="/anime?status=completed" className="text-sm text-primary flex items-center gap-1 hover:underline">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        {isLoading ? (
          <GridSkeleton count={6} />
        ) : completedAnime.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {completedAnime.slice(0, 12).map((anime) => (
              <AnimeCard key={anime.animeId} anime={anime} />
            ))}
          </div>
        ) : (
          <EmptyState title="No completed anime found." description="Explore our ongoing series!" />
        )}
      </section>

      {homeData?.recommendedAnimeList && homeData.recommendedAnimeList.length > 0 && (
        <section className="container px-4">
          <h2 className="text-xl font-bold text-white mb-4">Recommended Anime</h2>
          {isLoading ? (
            <GridSkeleton count={6} />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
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
