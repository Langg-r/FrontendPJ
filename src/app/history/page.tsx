"use client";

import { useState } from "react";
import { useHistoryStore } from "@/store/historyStore";
import { ContinueWatchingCard } from "@/components/ContinueWatchingCard";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { History, Trash2, ArrowDownUp } from "lucide-react";
import Link from "next/link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function HistoryPage() {
  const { history, removeHistory } = useHistoryStore();
  const [sortOrder, setSortOrder] = useState<"recent" | "oldest">("recent");

  const sortedHistory = [...history].sort((a, b) =>
    sortOrder === "recent" ? b.watchedAt - a.watchedAt : a.watchedAt - b.watchedAt
  );

  const clearAllHistory = () => {
    history.forEach((entry) => removeHistory(entry.animeId));
  };

  if (history.length === 0) {
    return (
      <div className="container px-4 py-8 sm:px-6 lg:px-8">
        <EmptyState
          title="No Watch History"
          description="Your watch history will appear here when you start watching anime."
          icon={<History className="w-16 h-16 text-muted-foreground/40 mb-4" />}
          action={
            <Link href="/" passHref>
              <Button className="bg-primary hover:bg-primary/90 rounded-full">Browse Anime</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="flex items-center justify-between mb-6 sm:mb-8 gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">Watch History</h1>
          <p className="text-sm text-muted-foreground mt-1">{history.length} anime in your history</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="neutral"
            size="sm"
            onClick={() => setSortOrder(sortOrder === "recent" ? "oldest" : "recent")}
            className="h-9 rounded-full bg-secondary-background border-border text-foreground hover:bg-white/10"
          >
            <ArrowDownUp className="w-4 h-4 mr-1.5" />
            {sortOrder === "recent" ? "Newest" : "Oldest"}
          </Button>
          <AlertDialog>
            <AlertDialogTrigger>
              <span
                role="button"
                tabIndex={0}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 h-9 px-3.5 text-sm font-medium transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </span>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-secondary-background border-border">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-foreground">Clear Watch History?</AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground">
                  This will remove all anime from your watch history. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-secondary-background border-border text-foreground hover:bg-white/10">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={clearAllHistory}
                  className="bg-red-600 hover:bg-red-700 text-foreground"
                >
                  Clear History
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {sortedHistory.map((entry) => (
          <ContinueWatchingCard key={entry.animeId} history={entry} />
        ))}
      </div>
    </div>
  );
}