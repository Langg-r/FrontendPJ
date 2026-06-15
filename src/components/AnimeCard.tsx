"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Star } from "lucide-react";
import { Anime } from "@/types/anime";

interface AnimeCardProps {
  anime: Anime;
  showProgress?: boolean;
  progress?: number;
}

export function AnimeCard({ anime, showProgress, progress }: AnimeCardProps) {
  const slug = anime.animeId || "";

  return (
    <Link href={`/anime/${slug}`}>
      <Card className="group overflow-hidden border-4 border-black bg-card shadow-brutal hover:shadow-brutal-lg hover:translate-x-1 hover:translate-y-1 transition-all duration-150 cursor-pointer">
        <div className="relative aspect-[2/3] overflow-hidden">
          <Image
            src={anime.poster || "/placeholder-anime.jpg"}
            alt={anime.title || "Anime"}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-150"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <div className="bg-primary border-4 border-black shadow-brutal p-3">
              <Play className="w-8 h-8 text-black fill-black" />
            </div>
          </div>
          {anime.score && (
            <div className="absolute top-2 right-2 bg-black border-3 border-primary px-2 py-1 flex items-center gap-1 shadow-brutal">
              <Star className="w-4 h-4 text-primary fill-primary" />
              <span className="text-sm font-bold text-white">{anime.score}</span>
            </div>
          )}
          {anime.status && (
            <Badge className="absolute top-2 left-2 bg-accent border-3 border-black font-bold shadow-brutal">
              {anime.status}
            </Badge>
          )}
          {showProgress && progress !== undefined && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
        <CardContent className="p-3">
          <h3 className="font-semibold text-sm line-clamp-2 mb-1 text-white">
            {anime.title}
          </h3>
          {anime.episodes != null && (
            <p className="text-xs text-gray-400">
              {anime.episodes} Episodes
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
