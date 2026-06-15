"use client";

import { mockGenreData } from "@/mocks/genre.mock";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  Action: "from-red-600 to-red-800",
  Adventure: "from-green-600 to-green-800",
  Comedy: "from-yellow-500 to-yellow-700",
  Drama: "from-purple-600 to-purple-800",
  Fantasy: "from-indigo-600 to-indigo-800",
  "Sci-Fi": "from-cyan-600 to-cyan-800",
  "Slice of Life": "from-pink-400 to-pink-600",
  Sports: "from-orange-500 to-orange-700",
  Supernatural: "from-violet-600 to-violet-800",
  Thrimester: "from-gray-600 to-gray-800",
  Romance: "from-pink-600 to-pink-800",
  Mystery: "from-slate-600 to-slate-800",
  Horror: "from-red-900 to-black",
  Mecha: "from-gray-500 to-gray-700",
  Music: "from-amber-500 to-amber-700",
  Psychological: "from-zinc-600 to-zinc-800",
};

export default function GenresPage() {
  return (
    <div className="container px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Genres</h1>
        <p className="text-gray-400">Browse anime by genre</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {mockGenreData.map((genre) => {
          const Icon = genreIcons[genre] || Film;
          const colorClass = genreColors[genre] || "from-blue-600 to-blue-800";
          return (
            <Link key={genre} href={`/genres/${encodeURIComponent(genre.toLowerCase())}`}>
              <Card className={`overflow-hidden border-none bg-gradient-to-br ${colorClass} hover:scale-105 transition-transform duration-300 cursor-pointer`}>
                <CardContent className="p-4 flex flex-col items-center justify-center text-center min-h-[120px]">
                  <Icon className="w-8 h-8 text-white mb-2" />
                  <span className="text-sm font-semibold text-white">{genre}</span>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
