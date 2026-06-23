"use client";

import { useFavoriteStore } from "@/store/favoriteStore";
import { AnimeCard } from "@/components/AnimeCard";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Anime } from "@/types/anime";
import Link from "next/link";

export default function SubscribedPage() {
  const { favorites } = useFavoriteStore();
  const [sortBy, setSortBy] = useState<"recent" | "title" | "score">("recent");

  const sortedFavorites = [...favorites].sort((a, b) => {
    if (sortBy === "recent") return b.addedAt - a.addedAt;
    if (sortBy === "title") return (a.title || "").localeCompare(b.title || "");
    return parseFloat(b.score || "0") - parseFloat(a.score || "0");
  });

  if (favorites.length === 0) {
    return (
      <div className="container px-4 py-8 sm:px-6 lg:px-8">
        <EmptyState
          title="No Favorites Yet"
          description="Start adding your favorite anime to keep track of them here."
          icon={<Star className="w-16 h-16 text-muted-foreground/40 mb-4" />}
          action={
            <Link href="/" passHref>
              <Button className="bg-primary hover:bg-primary/90 rounded-full">Browse Anime</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="flex items-center justify-between mb-6 sm:mb-8 gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">My Favorites</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {favorites.length} anime in your favorites
          </p>
        </div>
        <Select value={sortBy} onValueChange={(value) => setSortBy(value as any)}>
          <SelectTrigger className="h-9 w-[160px] rounded-full bg-secondary-background border-border text-foreground">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent className="bg-secondary-background border-border">
            <SelectItem value="recent">Recently Added</SelectItem>
            <SelectItem value="title">Title (A-Z)</SelectItem>
            <SelectItem value="score">Highest Score</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
        {sortedFavorites.map((anime) => {
          const animeData: Anime = {
            title: anime.title,
            poster: anime.poster,
            animeId: anime.animeId,
            href: `/anime/${anime.animeId}`,
            score: anime.score,
            status: anime.status,
          };
          return <AnimeCard key={anime.animeId} anime={animeData} />;
        })}
      </div>
    </div>
  );
}