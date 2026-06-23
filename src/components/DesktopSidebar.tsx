"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, History, Star, Grid, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants";

export function DesktopSidebar() {
  const pathname = usePathname();

  const mainNavItems = [
    { name: "Home", href: ROUTES.HOME, icon: Home },
    { name: "Schedule", href: ROUTES.SCHEDULE, icon: Calendar },
    { name: "History", href: ROUTES.HISTORY, icon: History },
    { name: "Favorites", href: ROUTES.SUBSCRIBED, icon: Star },
    { name: "All Anime", href: ROUTES.UNLIMITED, icon: Grid },
  ];

  return (
    <nav className="hidden w-64 shrink-0 flex-col gap-6 border-r-2 border-border bg-background p-5 lg:flex">
      <Link href={ROUTES.HOME} className="flex items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground shadow-shadow">
          <Sparkles className="size-5" />
        </span>
        <span className="text-lg font-heading">
          AnimeWatch<span className="text-main">.app</span>
        </span>
      </Link>

      <div className="flex flex-col gap-1">
        {mainNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-base border-2 px-3 py-2 text-sm font-heading transition-all",
                isActive
                  ? "border-border bg-main text-main-foreground shadow-shadow"
                  : "border-transparent text-foreground/70 hover:border-border hover:bg-secondary-background hover:text-foreground"
              )}
            >
              <item.icon className="size-4" />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
