"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Home, Calendar, History, Star, Grid, Rocket, CheckCircle, TrendingUp, Flame, Play } from "lucide-react";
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
      href: ROUTES.SUBSCRIBED, // Using SUBSCRIBED for Favorites based on spec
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
    <nav className="hidden lg:flex flex-col w-64 border-r border-gray-800 bg-card p-4 space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Image src="/logo.svg" alt="AnimeWatch.app Logo" width={32} height={32} />
        <span className="text-xl font-bold text-white">AnimeWatch.app</span>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Menu</h3>
        {mainNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Explore</h3>
        {exploreNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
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
