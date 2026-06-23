"use client";

import { useState, useMemo } from "react";
import { useSchedule } from "@/hooks/useAnimeQueries";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { ScheduleSkeleton } from "@/components/Skeletons";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const DAYS_OF_WEEK = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
];

export default function SchedulePage() {
  const { data: scheduleData, isLoading, error, refetch } = useSchedule();
  const today = new Date().getDay();
  const todayName = DAYS_OF_WEEK[today === 0 ? 6 : today - 1];
  const [selectedDay, setSelectedDay] = useState(todayName);

  const dayMap = useMemo(() => {
    const map: Record<string, { title: string; slug: string; poster: string }[]> = {};
    if (scheduleData) {
      for (const day of scheduleData) {
        map[day.day] = day.anime_list.map((a) => ({
          title: a.title,
          slug: a.slug,
          poster: a.poster,
        }));
      }
    }
    return map;
  }, [scheduleData]);

  if (error) {
    return (
      <div className="container px-4 py-8 sm:px-6 lg:px-8">
        <EmptyState
          title="Failed to Load Schedule"
          description="There was an error loading the schedule. Please try again."
          action={
            <Button onClick={() => refetch()} className="bg-primary hover:bg-primary/90">
              Retry
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">Anime Schedule</h1>
        <p className="text-sm text-muted-foreground mt-1">Check when your favorite anime episodes air</p>
      </div>

      <Tabs value={selectedDay} onValueChange={setSelectedDay}>
        <div className="-mx-4 sm:mx-0 mb-6 overflow-x-auto">
          <TabsList className="inline-flex w-auto min-w-full sm:grid sm:grid-cols-7 gap-1 px-4 sm:px-1 h-auto p-1 rounded-2xl bg-secondary-background border-2 border-border">
            {DAYS_OF_WEEK.map((day) => {
              const isToday = day === todayName;
              return (
                <TabsTrigger
                  key={day}
                  value={day}
                  className="shrink-0 sm:shrink rounded-xl px-4 py-2 text-sm data-[state=active]:bg-primary data-[state=active]:text-foreground text-foreground/60"
                >
                  {isToday && (
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5" />
                  )}
                  {day}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        {DAYS_OF_WEEK.map((day) => (
          <TabsContent key={day} value={day} className="mt-0">
            {isLoading ? (
              <ScheduleSkeleton />
            ) : dayMap[day] && dayMap[day].length > 0 ? (
              <div className="space-y-3">
                {dayMap[day].map((item) => (
                  <Link
                    key={item.slug}
                    href={`/anime/${item.slug}`}
                    className="block group"
                  >
                    <Card className="p-3 sm:p-4 bg-secondary-background border-border hover:bg-main hover:border-border rounded-2xl transition-all">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="relative w-14 h-20 sm:w-16 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden">
                          <Image
                            src={item.poster}
                            alt={item.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm sm:text-base text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1.5">
                            <Clock className="w-3 h-3" />
                            <span>{day}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No Scheduled Anime"
                description={`No anime scheduled for ${day}`}
                icon={<Calendar className="w-16 h-16 text-muted-foreground/40 mb-4" />}
              />
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}