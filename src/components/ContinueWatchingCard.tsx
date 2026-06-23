"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { WatchHistory } from "@/types/history";

interface ContinueWatchingCardProps {
  history: WatchHistory;
}

export function ContinueWatchingCard({ history }: ContinueWatchingCardProps) {
  const progressPercentage = history.duration > 0 ? (history.progress / history.duration) * 100 : 0;

  return (
    <Link href={`/watch/${history.episodeId}?anime=${history.animeId}`} className="group block">
      <article className="nb-hover-lift flex flex-col overflow-hidden rounded-base border-2 border-border bg-secondary-background shadow-shadow">
        <div className="relative aspect-video overflow-hidden border-b-2 border-border">
          <Image
            src={history.poster || "/placeholder-anime.svg"}
            alt={history.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition-opacity group-hover:bg-foreground/40 group-hover:opacity-100">
            <span className="inline-flex size-14 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground shadow-shadow">
              <Play className="size-6 fill-current" />
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 px-2 pb-2">
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </div>
        <div className="flex flex-col gap-1 p-3">
          <h3 className="line-clamp-1 text-sm font-heading text-foreground">
            {history.title}
          </h3>
          <p className="text-xs text-foreground/60">
            Episode {history.episodeNumber}
          </p>
          <div className="mt-1 flex items-center justify-between">
            <span className="flex items-center gap-1 text-xs text-foreground/60">
              <Clock className="size-3" />
              {Math.floor(progressPercentage)}% watched
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
