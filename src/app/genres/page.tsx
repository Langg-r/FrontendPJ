"use client";

import { mockGenreData } from "@/mocks/genre.mock";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
  Activity,
  Sword,
  Laugh,
  Heart,
  Ghost,
  Rocket,
  Cake,
  Trophy,
  Zap,
  Search,
  Music,
  Brain,
  Timer,
  Smile,
  Film,
  Car,
} from "lucide-react";

const genreIcons: Record<string, React.ComponentType<any>> = {
  Action: Sword,
  Adventure: Rocket,
  Comedy: Laugh,
  Drama: Activity,
  Fantasy: Ghost,
  "Sci-Fi": Rocket,
  "Slice of Life": Cake,
  Sports: Trophy,
  Supernatural: Zap,
  Thriller: Search,
  Romance: Heart,
  Mystery: Search,
  Horror: Ghost,
  Mecha: Car,
  Music: Music,
  Psychological: Brain,
  Ecchi: Smile,
  Shounen: Sword,
  Seinen: Timer,
  Josei: Heart,
  Kids: Film,
};

const genreColors: Record<string, string> = {
  Action: "from-rose-500/80 to-rose-700/80",
  Adventure: "from-emerald-500/80 to-emerald-700/80",
  Comedy: "from-amber-400/80 to-amber-600/80",
  Drama: "from-purple-500/80 to-purple-700/80",
  Fantasy: "from-indigo-500/80 to-indigo-700/80",
  "Sci-Fi": "from-cyan-500/80 to-cyan-700/80",
  "Slice of Life": "from-pink-400/80 to-pink-600/80",
  Sports: "from-orange-500/80 to-orange-700/80",
  Supernatural: "from-violet-500/80 to-violet-700/80",
  Thriller: "from-slate-500/80 to-slate-700/80",
  Romance: "from-pink-500/80 to-rose-600/80",
  Mystery: "from-slate-500/80 to-zinc-700/80",
  Horror: "from-red-900/80 to-black/80",
  Mecha: "from-slate-500/80 to-slate-700/80",
  Music: "from-amber-500/80 to-amber-700/80",
  Psychological: "from-zinc-600/80 to-zinc-800/80",
};

export default function GenresPage() {
  return (
    <div className="container px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">Genres</h1>
        <p className="text-sm text-muted-foreground mt-1">Browse anime by genre</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {mockGenreData.map((genre) => {
          const Icon = genreIcons[genre] || Film;
          const colorClass = genreColors[genre] || "from-blue-500/80 to-blue-700/80";
          return (
            <Link
              key={genre}
              href={`/genres/${encodeURIComponent(genre.toLowerCase())}`}
              className="group"
            >
              <Card className={`overflow-hidden rounded-base border-2 border-border bg-gradient-to-br ${colorClass} hover:scale-[1.03] hover:shadow-xl hover:shadow-primary/20 transition-all duration-300`}>
                <CardContent className="p-4 sm:p-5 flex flex-col items-center justify-center text-center min-h-[120px]">
                  <Icon className="w-7 h-7 text-foreground mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-semibold text-foreground">{genre}</span>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}