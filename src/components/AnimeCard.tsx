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
      <Card className="group overflow-hidden rounded-2xl border border-white/5 bg-card/80 backdrop-blur-sm shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
        <div className="relative aspect-[2/3] overflow-hidden rounded-t-2xl">
          <Image
            src={anime.poster || "/placeholder-anime.jpg"}
            alt={anime.title || "Anime"}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
            <div className="rounded-full bg-primary p-4 shadow-lg shadow-primary/30">
              <Play className="w-6 h-6 text-white fill-white" />
            </div>
          </div>
          {anime.score && (
            <div className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-xs font-medium text-white backdrop-blur-md">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              {anime.score}
            </div>
          )}
          {anime.status && (
            <Badge className="absolute top-2 left-2 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/10">
              {anime.status}
            </Badge>
          )}
          {showProgress && progress !== undefined && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-sm line-clamp-2 mb-1 text-white group-hover:text-primary transition-colors">
            {anime.title}
          </h3>
          {anime.episodes != null && (
            <p className="text-xs text-muted-foreground">
              {anime.episodes} Episodes
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
