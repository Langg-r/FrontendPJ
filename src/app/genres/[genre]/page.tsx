"use client";

import { use } from "react";
import { useHomeAnime } from "@/hooks/useAnimeQueries";
import { AnimeCard } from "@/components/AnimeCard";
import { GridSkeleton } from "@/components/Skeletons";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function GenreDetailPage({
  params,
}: {
  params: Promise<{ genre: string }>;
}) {
  const { genre } = use(params);
  const decodedGenre = decodeURIComponent(genre);
  const genreName = decodedGenre.charAt(0).toUpperCase() + decodedGenre.slice(1);

  const { data: homeData, isLoading, error, refetch } = useHomeAnime();

  const allAnime = [
    ...(homeData?.ongoing?.animeList || []),
    ...(homeData?.completed?.animeList || []),
  ];

  const filteredAnime = allAnime.filter((anime) =>
    anime.genreList?.some(
      (g) => g.title.toLowerCase() === decodedGenre.toLowerCase()
    )
  );

  if (error) {
    return (
      <div className="container px-4 py-8 sm:px-6 lg:px-8">
        <EmptyState
          title="Failed to Load Anime"
          description="There was an error loading anime for this genre. Please try again."
          action={
            <Button onClick={() => refetch()} className="bg-primary hover:bg-primary/90">
              Retry
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <Link
        href="/genres"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Genres
      </Link>

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">{genreName}</h1>
          <Badge className="rounded-full bg-primary/20 text-primary border border-primary/30">
            {filteredAnime?.length || 0} anime
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">Browse {genreName.toLowerCase()} anime</p>
      </div>

      {isLoading ? (
        <GridSkeleton count={12} />
      ) : filteredAnime && filteredAnime.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {filteredAnime.map((anime) => (
            <AnimeCard key={anime.animeId} anime={anime} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={`No ${genreName} Anime Found`}
          description="Try browsing other genres or check back later."
          action={
            <Link href="/genres" passHref>
              <Button className="bg-primary hover:bg-primary/90">View All Genres</Button>
            </Link>
          }
        />
      )}
    </div>
  );
}