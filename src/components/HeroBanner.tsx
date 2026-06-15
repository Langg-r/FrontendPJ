"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Anime } from "@/types/anime";

interface HeroBannerProps {
  anime: Anime;
  onWatch?: () => void;
}

export function HeroBanner({ anime, onWatch }: HeroBannerProps) {
  const slug = anime.animeId || anime.href?.split('/').pop() || "";

  return (
    <div className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
      <Image
        src={anime.banner || anime.poster || "/placeholder-banner.jpg"}
        alt={anime.title || "Anime Banner"}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            {anime.title}
          </h1>
          {anime.alternativeTitle && (
            <p className="text-lg text-gray-300 mb-2 italic">
              {anime.alternativeTitle}
            </p>
          )}
          {anime.score && (
            <div className="flex items-center gap-4 mb-4 text-white">
              <span className="font-semibold text-primary">{anime.score} Rating</span>
              {anime.views && <span>{anime.views} Views</span>}
              {anime.status && <span className="text-green-400">{anime.status}</span>}
            </div>
          )}
          <p className="text-gray-300 line-clamp-3 mb-6 text-lg">
            {anime.synopsis}
          </p>
          <div className="flex gap-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-black font-black px-8 border-4 border-black shadow-brutal-xl hover:shadow-brutal hover:translate-x-2 hover:translate-y-2 transition-all duration-100 uppercase"
              onClick={onWatch}
            >
              <Play className="w-5 h-5 mr-2 fill-black" />
              Watch Now
            </Button>
            <Link href={`/anime/${slug}`} passHref>
              <Button
                size="lg"
                variant="outline"
                className="bg-card border-4 border-primary text-primary font-bold hover:bg-primary hover:text-black shadow-brutal-lg hover:shadow-brutal hover:translate-x-1 hover:translate-y-1 transition-all duration-100"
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
