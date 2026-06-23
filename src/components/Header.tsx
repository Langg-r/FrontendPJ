"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SearchBar } from "./SearchBar";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-border bg-background">
      <div className="container flex h-16 items-center justify-between gap-3 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="inline-flex size-9 items-center justify-center rounded-base border-2 border-border bg-main text-main-foreground shadow-shadow">
            <Sparkles className="size-5" />
          </span>
          <span className="text-lg font-heading tracking-tight sm:text-xl">
            AnimeWatch<span className="text-main">.app</span>
          </span>
        </Link>

        <div className="hidden flex-1 max-w-md md:block">
          <SearchBar />
        </div>
      </div>

      <div className="container border-t-2 border-border px-4 py-3 md:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
