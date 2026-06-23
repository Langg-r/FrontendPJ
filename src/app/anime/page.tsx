"use client";

import { useState, useMemo } from "react";
import { useUnlimitedAnime } from "@/hooks/useAnimeQueries";
import { SimpleAnimeCard } from "@/components/SimpleAnimeCard";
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
import { Search, X } from "lucide-react";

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
      filtered = filtered.filter((anime) => anime.status === filterStatus);
    }

    filtered.sort((a, b) => {
      if (sortBy === "title") {
        return (a.title || "").localeCompare(b.title || "");
      } else if (sortBy === "score") {
        return parseFloat(b.score || "0") - parseFloat(a.score || "0");
      } else {
        const dateA = a.lastReleaseDate || a.latestReleaseDate || "";
        const dateB = b.lastReleaseDate || b.latestReleaseDate || "";
        return dateB.localeCompare(dateA);
      }
    });

    return filtered;
  }, [animeList, searchQuery, sortBy, filterStatus]);

  if (error) {
    return (
      <div className="container px-4 py-8 sm:px-6 lg:px-8">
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

  const hasFilters = !!searchQuery || filterStatus !== "all";

  return (
    <div className="container px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">All Anime</h1>
        <p className="text-sm text-muted-foreground mt-1">Browse and discover anime</p>
      </div>

      <div className="mb-6 space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search anime..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 h-11 rounded-xl bg-secondary-background border-border text-foreground placeholder:text-foreground/40 focus:border-primary/60 focus:bg-white/10"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-muted-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as any)}>
            <SelectTrigger className="h-10 rounded-xl bg-secondary-background border-border text-foreground">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-secondary-background border-border">
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="title">Title (A-Z)</SelectItem>
              <SelectItem value="score">Highest Score</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as any)}>
            <SelectTrigger className="h-10 rounded-xl bg-secondary-background border-border text-foreground">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-secondary-background border-border">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Ongoing">Ongoing</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          {hasFilters && (
            <Button
              variant="noShadow"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setFilterStatus("all");
              }}
              className="h-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-white/10"
            >
              <X className="w-4 h-4 mr-1" />
              Clear
            </Button>
          )}
        </div>

        {hasFilters && (
          <p className="text-xs text-muted-foreground">
            {filteredAndSortedAnime.length} result{filteredAndSortedAnime.length === 1 ? "" : "s"}
          </p>
        )}
      </div>

      {isLoading ? (
        <GridSkeleton count={18} />
      ) : filteredAndSortedAnime.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {filteredAndSortedAnime.map((anime) => (
            <SimpleAnimeCard key={anime.animeId} anime={anime} />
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
