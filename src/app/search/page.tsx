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
      <div className="container px-4 py-8">
        <EmptyState
          title="No Search Query"
          description="Please enter a search term to find anime."
          icon={<Search className="w-16 h-16 text-gray-600 mb-4" />}
          action={
            <Link href="/" passHref>
              <Button className="bg-primary hover:bg-primary/90">Go Home</Button>
            </Link>
          }
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container px-4 py-8">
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
    <div className="container px-4 py-8">
      <div className="mb-8">
        <Link
          href="/"
          className="text-primary hover:underline flex items-center gap-2 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-3xl font-bold text-white mb-2">
          Search Results for &quot;{query}&quot;
        </h1>
        {!isLoading && searchResults && (
          <p className="text-gray-400">
            {searchResults.length} {searchResults.length === 1 ? "result" : "results"} found
          </p>
        )}
      </div>

      {isLoading ? (
        <GridSkeleton count={12} />
      ) : searchResults && searchResults.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {searchResults.map((anime) => (
            <AnimeCard key={anime.animeId} anime={anime} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Results Found"
          description={`No anime found matching "${query}". Try a different search term.`}
          icon={<Search className="w-16 h-16 text-gray-600 mb-4" />}
          action={
            <Link href="/" passHref>
              <Button className="bg-primary hover:bg-primary/90">Browse Anime</Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
