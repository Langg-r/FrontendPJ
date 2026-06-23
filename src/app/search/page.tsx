"use client";

import { use } from "react";
import { useSearchAnime } from "@/hooks/useAnimeQueries";
import { AnimeCard } from "@/components/AnimeCard";
import { GridSkeleton } from "@/components/Skeletons";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Search, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q: query } = use(searchParams);

  const { data: searchResults, isLoading, error, refetch } = useSearchAnime(query || "");

  if (!query) {
    return (
      <div className="container px-4 py-8 sm:px-6 lg:px-8">
        <EmptyState
          title="No Search Query"
          description="Please enter a search term to find anime."
          icon={<Search className="w-16 h-16 text-muted-foreground/40 mb-4" />}
          action={
            <Link href="/" passHref>
              <Button className="bg-primary hover:bg-primary/90 rounded-full">Go Home</Button>
            </Link>
          }
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container px-4 py-8 sm:px-6 lg:px-8">
        <EmptyState
          title="Search Failed"
          description="There was an error searching for anime. Please try again."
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
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
          Search Results
        </h1>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
          {query ? `Results for "${query}"` : ""}
        </p>
        {!isLoading && searchResults && (
          <p className="text-xs text-muted-foreground mt-1">
            {searchResults.length} {searchResults.length === 1 ? "result" : "results"} found
          </p>
        )}
      </div>

      {isLoading ? (
        <GridSkeleton count={12} />
      ) : searchResults && searchResults.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {searchResults.map((anime) => (
            <AnimeCard key={anime.animeId} anime={anime} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Results Found"
          description={`No anime found matching "${query}". Try a different search term.`}
          icon={<Search className="w-16 h-16 text-muted-foreground/40 mb-4" />}
          action={
            <Link href="/" passHref>
              <Button className="bg-primary hover:bg-primary/90 rounded-full">Browse Anime</Button>
            </Link>
          }
        />
      )}
    </div>
  );
}