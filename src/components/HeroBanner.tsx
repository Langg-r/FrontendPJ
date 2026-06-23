"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Info, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
    <section className="relative w-full h-[70vh] min-h-[500px] overflow-hidden border-b-2 border-border">
      <Image
        src={anime.banner || anime.poster || "/placeholder-banner.svg"}
        alt={anime.title || "Anime Banner"}
        fill
        sizes="100vw"
        className="object-cover"
        priority
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
        <div className="max-w-2xl rounded-base border-2 border-border bg-secondary-background p-6 shadow-shadow">
          <h1 className="mb-3 text-4xl font-heading leading-tight text-foreground md:text-6xl">
            {anime.title}
          </h1>
          {anime.alternativeTitle && (
            <p className="mb-3 text-lg italic text-foreground/70">
              {anime.alternativeTitle}
            </p>
          )}
          <div className="mb-4 flex flex-wrap items-center gap-3">
            {anime.score && (
              <Badge className="gap-1" variant="neutral">
                <Star className="size-3 fill-current" />
                {anime.score}
              </Badge>
            )}
            {anime.views && (
              <span className="text-sm text-foreground/70">{anime.views} views</span>
            )}
            {anime.status && (
              <Badge variant="default">{anime.status}</Badge>
            )}
          </div>
          <p className="mb-6 line-clamp-3 whitespace-pre-line text-base text-foreground">
            {formatSynopsis(anime.synopsis)}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={watchHref}>
                <Play className="fill-current" />
                Watch Now
              </Link>
            </Button>
            <Button asChild size="lg" variant="neutral">
              <Link href={`/anime/${slug}`}>
                <Info />
                More Info
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
