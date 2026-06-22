"use client";

import Link from "next/link";
import { SearchBar } from "./SearchBar";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-background/50">
      <div className="container flex h-14 sm:h-16 items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent tracking-tight">AnimeWatch</span>
          </Link>
        </div>

        <div className="flex-1 max-w-md hidden md:block">
          <SearchBar />
        </div>
      </div>

      <div className="container px-4 pb-3 md:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
