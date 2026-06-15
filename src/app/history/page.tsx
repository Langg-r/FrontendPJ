"use client";

import { useHistoryStore } from "@/store/historyStore";
import { ContinueWatchingCard } from "@/components/ContinueWatchingCard";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { History, Trash2 } from "lucide-react";
import { useState } from "react";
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

  const sortedHistory = [...history].sort((a, b) => {
    return sortOrder === "recent" 
      ? b.watchedAt - a.watchedAt 
      : a.watchedAt - b.watchedAt;
  });

  const clearAllHistory = () => {
    history.forEach((entry) => removeHistory(entry.animeId));
  };

  if (history.length === 0) {
    return (
      <div className="container px-4 py-8">
        <EmptyState
          title="No Watch History"
          description="Your watch history will appear here when you start watching anime."
          icon={<History className="w-16 h-16 text-gray-600 mb-4" />}
          action={
            <Link href="/" passHref>
              <Button className="bg-primary hover:bg-primary/90">Browse Anime</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Watch History</h1>
          <p className="text-gray-400">{history.length} anime in your history</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortOrder(sortOrder === "recent" ? "oldest" : "recent")}
            className="border-gray-700 text-white hover:bg-gray-800"
          >
            {sortOrder === "recent" ? "Most Recent" : "Oldest First"}
          </Button>
          <AlertDialog>
            <AlertDialogTrigger>
              <span
                role="button"
                tabIndex={0}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-transparent bg-destructive/10 text-destructive hover:bg-destructive/20 h-7 text-[0.8rem] px-2.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </span>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-card border-gray-700">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-white">Clear Watch History?</AlertDialogTitle>
                <AlertDialogDescription className="text-gray-400">
                  This will remove all anime from your watch history. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-gray-800 text-white border-gray-700">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={clearAllHistory}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Clear History
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sortedHistory.map((entry) => (
          <ContinueWatchingCard key={entry.animeId} history={entry} />
        ))}
      </div>
    </div>
  );
}
