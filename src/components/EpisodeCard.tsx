"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Eye, Calendar } from "lucide-react";

interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  thumbnail: string;
  releaseDate: string;
  views: string;
}

interface EpisodeCardProps {
  episode: Episode;
  animeSlug?: string;
  isWatched?: boolean;
}

export function EpisodeCard({ episode, animeSlug, isWatched }: EpisodeCardProps) {
  const href = animeSlug ? `/watch/${episode.id}?anime=${animeSlug}` : `/watch/${episode.id}`;

  return (
    <Link href={href} className="group block">
      <article className="nb-hover-lift flex gap-3 overflow-hidden rounded-base border-2 border-border bg-secondary-background p-3 shadow-shadow">
        <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-base border-2 border-border">
          <Image
            src={episode.thumbnail || "/placeholder-episode.svg"}
            alt={episode.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="128px"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition-opacity group-hover:bg-foreground/40 group-hover:opacity-100">
            <span className="inline-flex size-9 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground shadow-shadow">
              <Play className="size-4 fill-current" />
            </span>
          </div>
          {isWatched && (
            <div className="absolute right-1 top-1 inline-flex size-6 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground shadow-shadow">
              <Eye className="size-3" />
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h4 className="line-clamp-2 text-sm font-heading text-foreground">
            Episode {episode.episodeNumber}: {episode.title}
          </h4>
          <div className="flex items-center gap-3 text-xs text-foreground/60">
            {episode.releaseDate && (
              <span className="flex items-center gap-1">
                <Calendar className="size-3" />
                {episode.releaseDate}
              </span>
            )}
            {episode.views && (
              <span className="flex items-center gap-1">
                <Eye className="size-3" />
                {episode.views}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
