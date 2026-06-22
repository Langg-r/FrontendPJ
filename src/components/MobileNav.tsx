"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, History, Heart, Grid } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants";

export function MobileNav() {
  const pathname = usePathname();

  const navItems = [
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
      name: "Favorites",
      href: ROUTES.SUBSCRIBED,
      icon: Heart,
    },
    {
      name: "History",
      href: ROUTES.HISTORY,
      icon: History,
    },
    {
      name: "Anime",
      href: ROUTES.UNLIMITED,
      icon: Grid,
    },
  ];

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 lg:hidden pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center gap-1 px-2 py-2 rounded-2xl bg-sidebar/90 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/40">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[10px] font-medium transition-all duration-200 min-w-[56px]",
                isActive
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "text-white/60 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive && "fill-white/20")} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
