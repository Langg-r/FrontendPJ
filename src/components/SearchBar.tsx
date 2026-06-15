"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useSearchStore } from "@/store/searchStore";
import { useDebounce } from "@/hooks/useDebounce";

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const { searchHistory, trendingSearches, addSearchTerm } = useSearchStore();
  const debouncedQuery = useDebounce(query, 300);

  const handleSearch = (term: string) => {
    if (term.trim()) {
      addSearchTerm(term.trim());
      router.push(`/search?q=${encodeURIComponent(term.trim())}`);
      setIsFocused(false);
    }
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Search anime..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
          className="pl-10 pr-10 bg-card border-gray-700 text-white placeholder:text-gray-500 focus:border-primary"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {isFocused && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
          {query ? (
            <button
              onClick={() => handleSearch(query)}
              className="w-full px-4 py-3 text-left text-white hover:bg-gray-800 flex items-center gap-3"
            >
              <Search className="w-4 h-4 text-gray-400" />
              Search for &quot;{query}&quot;
            </button>
          ) : (
            <div className="p-4 space-y-4">
              {searchHistory.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Recent Searches</h4>
                  <div className="flex flex-wrap gap-2">
                    {searchHistory.map((term) => (
                      <Badge
                        key={term}
                        variant="outline"
                        className="cursor-pointer hover:bg-primary hover:text-white"
                        onClick={() => handleSearch(term)}
                      >
                        {term}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-2">Trending</h4>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.slice(0, 5).map((term) => (
                    <Badge
                      key={term}
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary hover:text-white"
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
