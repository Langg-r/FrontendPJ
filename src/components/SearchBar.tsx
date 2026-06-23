"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useSearchStore } from "@/store/searchStore";

export function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const { searchHistory, trendingSearches, addSearchTerm } = useSearchStore();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (term: string) => {
    if (term.trim()) {
      addSearchTerm(term.trim());
      router.push(`/search?q=${encodeURIComponent(term.trim())}`);
      setQuery("");
      setIsFocused(false);
    }
  };

  // Close dropdown on navigation
  useEffect(() => {
    setIsFocused(false);
    setQuery("");
  }, [pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full max-w-md" ref={inputRef}>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-foreground/60" />
        <Input
          type="text"
          placeholder="Search anime..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
          className="pl-9 pr-9"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setIsFocused(false);
            }}
            className="absolute right-2 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-base border-2 border-border bg-secondary-background text-foreground/70 transition-all hover:bg-main hover:text-main-foreground"
            aria-label="Clear search"
          >
            <X className="size-3" />
          </button>
        )}
      </div>

      {isFocused && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-base border-2 border-border bg-secondary-background shadow-shadow">
          {query ? (
            <button
              onClick={() => handleSearch(query)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left text-foreground transition-colors hover:bg-main hover:text-main-foreground"
            >
              <Search className="size-4" />
              Search for &quot;{query}&quot;
            </button>
          ) : (
            <div className="space-y-4 p-4">
              {searchHistory.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-heading uppercase tracking-wider text-foreground/60">
                    Recent
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {searchHistory.map((term) => (
                      <Badge
                        key={term}
                        variant="neutral"
                        className="cursor-pointer hover:bg-main hover:text-main-foreground"
                        onClick={() => handleSearch(term)}
                      >
                        {term}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <h4 className="mb-2 text-xs font-heading uppercase tracking-wider text-foreground/60">
                  Trending
                </h4>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.slice(0, 5).map((term) => (
                    <Badge
                      key={term}
                      variant="neutral"
                      className="cursor-pointer hover:bg-main hover:text-main-foreground"
                      onClick={() => handleSearch(term)}
                    >
                      {term}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
