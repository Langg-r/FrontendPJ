"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Anime } from "@/types/anime";

interface AnimeCardProps {
  anime: Anime;
  showProgress?: boolean;
  progress?: number;
}

export function AnimeCard({ anime, showProgress, progress }: AnimeCardProps) {
  const slug = anime.animeId || "";

  return (
    <Link href={`/anime/${slug}`} className="group block">
      <article className="nb-hover-lift flex flex-col overflow-hidden rounded-base border-2 border-border bg-secondary-background shadow-shadow">
        <div className="relative aspect-[2/3] overflow-hidden border-b-2 border-border">
          <Image
            src={anime.poster || "/placeholder-anime.svg"}
            alt={anime.title || "Anime"}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition-opacity duration-200 group-hover:bg-foreground/40 group-hover:opacity-100">
            <div className="inline-flex size-14 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground shadow-shadow">
              <Play className="size-6 fill-current" />
            </div>
          </div>
          {anime.score && (
            <div className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-base border-2 border-border bg-main px-2 py-0.5 text-xs font-heading text-main-foreground shadow-shadow">
              <Star className="size-3 fill-current" />
              {anime.score}
            </div>
          )}
          {anime.status && (
            <Badge className="absolute top-2 left-2" variant="neutral">
              {anime.status}
            </Badge>
          )}
          {showProgress && progress !== undefined && (
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-foreground/30">
              <div
                className="h-full bg-main"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-1 p-3">
          <h3 className="line-clamp-2 text-sm font-heading leading-tight text-foreground">
            {anime.title}
          </h3>
          {anime.episodes != null && (
            <p className="text-xs text-foreground/60">
              {anime.episodes} Episodes
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}
