"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, History, Heart, Grid } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants";

export function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: ROUTES.HOME, icon: Home },
    { name: "Schedule", href: ROUTES.SCHEDULE, icon: Calendar },
    { name: "Favorites", href: ROUTES.SUBSCRIBED, icon: Heart },
    { name: "History", href: ROUTES.HISTORY, icon: History },
    { name: "Anime", href: ROUTES.UNLIMITED, icon: Grid },
  ];

  return (
    <nav className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="flex items-center gap-1 rounded-base border-2 border-border bg-secondary-background p-1.5 shadow-shadow">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex min-w-[58px] flex-col items-center gap-0.5 rounded-base border-2 px-2.5 py-1.5 text-[10px] font-heading transition-all",
                isActive
                  ? "border-border bg-main text-main-foreground shadow-shadow"
                  : "border-transparent text-foreground/70 hover:text-foreground"
              )}
            >
              <item.icon className={cn("size-5", isActive && "fill-current")} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
