"use client";

import { useState, useMemo, useEffect } from "react";
import { useUnlimitedAnime } from "@/hooks/useAnimeQueries";
import { AnimeCard } from "@/components/AnimeCard";
import { GridSkeleton } from "@/components/Skeletons";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

export default function UnlimitedAnimePage() {
  const { data: animeList, isLoading, error, refetch } = useUnlimitedAnime();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"title" | "score" | "recent">("recent");
  const [filterStatus, setFilterStatus] = useState<"all" | "Ongoing" | "Completed">("all");

  const filteredAndSortedAnime = useMemo(() => {
    if (!animeList) return [];

    let filtered = [...animeList];

    if (searchQuery) {
      filtered = filtered.filter((anime) =>
        anime.title?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter(
        (anime) => anime.status === filterStatus
      );
    }

    filtered.sort((a, b) => {
      if (sortBy === "title") {
        return (a.title || "").localeCompare(b.title || "");
      } else if (sortBy === "score") {
        return parseFloat(b.score || "0") - parseFloat(a.score || "0");
      } else if (sortBy === "recent") {
        // Sort by lastReleaseDate (string 'DD Mon') or latestReleaseDate (string 'DD Mon')
        const dateA = a.lastReleaseDate || a.latestReleaseDate || "";
        const dateB = b.lastReleaseDate || b.latestReleaseDate || "";

        // Basic string comparison for now, can be improved with date parsing if needed
        return dateB.localeCompare(dateA);
      }
      return 0;
    });

    return filtered;
  }, [animeList, searchQuery, sortBy, filterStatus]);

  if (error) {
    return (
      <div className="container px-4 py-8">
        <EmptyState
          title="Failed to Load Anime"
          description="There was an error loading the anime list. Please try again."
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
        <h1 className="text-3xl font-bold text-white mb-2">All Anime</h1>
        <p className="text-gray-400">Browse and discover anime</p>
      </div>

      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search anime..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-gray-700 text-white placeholder:text-gray-500 focus:border-primary"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as any)}>
            <SelectTrigger className="w-[180px] bg-card border-gray-700 text-white">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-card border-gray-700">
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="title">Title (A-Z)</SelectItem>
              <SelectItem value="score">Highest Score</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as any)}>
            <SelectTrigger className="w-[180px] bg-card border-gray-700 text-white">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-gray-700">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Ongoing">Ongoing</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {(searchQuery || filterStatus !== "all") && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">
              {filteredAndSortedAnime.length} results
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setFilterStatus("all");
              }}
              className="text-primary hover:text-primary/80"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {isLoading ? (
        <GridSkeleton count={18} />
      ) : filteredAndSortedAnime.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filteredAndSortedAnime.map((anime) => (
            <AnimeCard key={anime.animeId} anime={anime} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Anime Found"
          description="Try adjusting your search or filters."
          action={
            <Button
              onClick={() => {
                setSearchQuery("");
                setFilterStatus("all");
              }}
              className="bg-primary hover:bg-primary/90"
            >
              Clear Filters
            </Button>
          }
        />
      )}
    </div>
  );
}
