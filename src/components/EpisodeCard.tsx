"use client";

import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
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
    <Link href={href}>
      <Card className="group overflow-hidden border-none bg-card hover:ring-2 hover:ring-primary transition-all duration-300 cursor-pointer">
        <div className="flex gap-3 p-3">
          <div className="relative w-32 h-20 flex-shrink-0 overflow-hidden rounded-md">
            <Image
              src={episode.thumbnail || "/placeholder-episode.jpg"}
              alt={episode.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="128px"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50">
              <Play className="w-6 h-6 text-white fill-white" />
            </div>
            {isWatched && (
              <div className="absolute top-1 right-1 bg-primary/90 rounded-full p-1">
                <Eye className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm text-white line-clamp-2 mb-1">
              Episode {episode.episodeNumber}: {episode.title}
            </h4>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              {episode.releaseDate && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {episode.releaseDate}
                </span>
              )}
              {episode.views && (
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {episode.views}
                </span>
              )}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
