"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Info, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Anime } from "@/types/anime";
import { formatSynopsis } from "@/lib/utils";

interface HeroBannerProps {
  anime: Anime;
  firstEpisodeId?: string;
}

export function HeroBanner({ anime, firstEpisodeId }: HeroBannerProps) {
  const slug = anime.animeId || anime.href?.split('/').pop() || "";
  const watchHref = firstEpisodeId ? `/watch/${firstEpisodeId}?anime=${slug}` : `/anime/${slug}`;

  return (
    <div className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
      <Image
        src={anime.banner || anime.poster || "/placeholder-banner.jpg"}
        alt={anime.title || "Anime Banner"}
        fill
        sizes="100vw"
        className="object-cover"
        preload
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
        <div className="max-w-2xl rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 p-6 shadow-2xl shadow-black/40">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-3 tracking-tight">
            {anime.title}
          </h1>
          {anime.alternativeTitle && (
            <p className="text-lg text-white/70 mb-3 italic">
              {anime.alternativeTitle}
            </p>
          )}
          {anime.score && (
            <div className="flex flex-wrap items-center gap-3 mb-4 text-white">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1 text-sm font-medium text-primary">
                <Star className="w-3 h-3 fill-primary" />
                {anime.score}
              </span>
              {anime.views && <span className="text-sm text-white/60">{anime.views} views</span>}
              {anime.status && (
                <span className="text-sm text-emerald-400">{anime.status}</span>
              )}
            </div>
          )}
          <p className="text-white/80 line-clamp-3 mb-6 text-base whitespace-pre-line">
            {formatSynopsis(anime.synopsis)}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={watchHref} passHref>
              <Button
                size="lg"
                className="rounded-full bg-primary hover:bg-primary/90 text-white font-semibold px-6 shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-300"
              >
                <Play className="w-5 h-5 mr-2 fill-white" />
                Watch Now
              </Button>
            </Link>
            <Link href={`/anime/${slug}`} passHref>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/20 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
              >
                <Info className="w-5 h-5 mr-2" />
                More Info
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
