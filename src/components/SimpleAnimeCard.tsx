"use client";

import Link from "next/link";
import { Anime } from "@/types/anime";

interface SimpleAnimeCardProps {
  anime: Anime;
}

export function SimpleAnimeCard({ anime }: SimpleAnimeCardProps) {
  const slug = anime.animeId || "";

  return (
    <Link href={`/anime/${slug}`} className="group block">
      <article className="flex flex-col gap-2 rounded-base border-2 border-border bg-secondary-background p-3 shadow-shadow transition-all hover:translate-x-reverseBoxShadowX hover:translate-y-reverseBoxShadowY hover:shadow-[8px_8px_0_0_var(--border)]">
        <h3 className="line-clamp-2 text-sm font-heading leading-tight text-foreground group-hover:text-main transition-colors">
          {anime.title}
        </h3>
        <div className="flex items-center gap-2 text-xs text-foreground/60">
          {anime.status && (
            <span className="rounded-base border border-border px-1.5 py-0.5 font-heading text-foreground/70">
              {anime.status}
            </span>
          )}
          {anime.episodes != null && (
            <span>{anime.episodes} Eps</span>
          )}
          {anime.score && (
            <span>⭐ {anime.score}</span>
          )}
        </div>
      </article>
    </Link>
  );
}
