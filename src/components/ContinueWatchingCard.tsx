"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Clock } from "lucide-react";
import { WatchHistory } from "@/types/history";
import { Progress } from "@/components/ui/progress";

interface ContinueWatchingCardProps {
  history: WatchHistory;
}

export function ContinueWatchingCard({ history }: ContinueWatchingCardProps) {
  const progressPercentage = history.duration > 0 ? (history.progress / history.duration) * 100 : 0;

  return (
    <Link href={`/watch/${history.episodeId}?anime=${history.animeId}`}>
      <Card className="group overflow-hidden border-none bg-card hover:ring-2 hover:ring-primary transition-all duration-300 cursor-pointer">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={history.poster || "/placeholder-anime.jpg"}
            alt={history.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-primary/90 rounded-full p-4">
              <Play className="w-8 h-8 text-white fill-white" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
            <Progress value={progressPercentage} className="h-1 rounded-none" />
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-white line-clamp-1 mb-1">
            {history.title}
          </h3>
          <p className="text-sm text-gray-400 mb-2">
            Episode {history.episodeNumber}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {Math.floor(progressPercentage)}% watched
            </span>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 text-white"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              Continue
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
