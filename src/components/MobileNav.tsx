"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, History, Bookmark, Heart } from "lucide-react";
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
      name: "Bookmark",
      href: ROUTES.SUBSCRIBED,
      icon: Bookmark,
    },
    {
      name: "History",
      href: ROUTES.HISTORY,
      icon: History,
    },
    {
      name: "Love",
      href: ROUTES.SUBSCRIBED,
      icon: Heart,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-gray-800">
      <div className="flex h-16 items-center justify-around px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 text-xs font-medium transition-colors",
                isActive ? "text-primary" : "text-gray-400 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive && "fill-primary text-primary")} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
