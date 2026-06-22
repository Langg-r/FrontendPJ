"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, History, Star, Grid, Rocket, CheckCircle, TrendingUp, Flame, Play, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants";

export function DesktopSidebar() {
  const pathname = usePathname();

  const mainNavItems = [
    {
      name: "Home",
      href: ROUTES.HOME,
      icon: Home,
    },
    {
      name: "Schedule",
      href: ROUTES.SCHEDULE,
      icon: Calendar,
    },
    {
      name: "History",
      href: ROUTES.HISTORY,
      icon: History,
    },
    {
      name: "Favorites",
      href: ROUTES.SUBSCRIBED,
      icon: Star,
    },
    {
      name: "Genres",
      href: ROUTES.GENRES,
      icon: Grid,
    },
  ];

  const exploreNavItems = [
    {
      name: "Unlimited",
      href: ROUTES.UNLIMITED,
      icon: Rocket,
    },
    {
      name: "Ongoing",
      href: `${ROUTES.UNLIMITED}?status=Ongoing`,
      icon: Flame,
    },
    {
      name: "Completed",
      href: `${ROUTES.UNLIMITED}?status=Completed`,
      icon: CheckCircle,
    },
    {
      name: "Popular",
      href: `${ROUTES.UNLIMITED}?sort=score`,
      icon: TrendingUp,
    },
    {
      name: "Trending",
      href: `${ROUTES.UNLIMITED}?sort=recent`,
      icon: Flame,
    },
    {
      name: "Movies",
      href: `${ROUTES.UNLIMITED}?type=Movie`,
      icon: Play,
    },
  ];

  return (
    <nav className="hidden lg:flex flex-col w-64 border-r border-white/5 bg-sidebar/80 backdrop-blur-md p-5 space-y-6">
      <Link href={ROUTES.HOME} className="flex items-center gap-3 mb-4">
        <div className="rounded-xl bg-gradient-to-br from-primary to-accent p-2.5 shadow-lg shadow-primary/30">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
          AnimeWatch.app
        </span>
      </Link>

      <div className="space-y-1">
        <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Menu</h3>
        {mainNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="space-y-1">
        <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Explore</h3>
        {exploreNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}