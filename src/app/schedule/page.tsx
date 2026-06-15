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

  const today = new Date().getDay();
  const todayName = DAYS_OF_WEEK[today === 0 ? 6 : today - 1];
  const [selectedDay, setSelectedDay] = useState(todayName);

  if (error) {
    return (
      <div className="container px-4 py-8">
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
    <div className="container px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Anime Schedule</h1>
        <p className="text-gray-400">Check when your favorite anime episodes air</p>
      </div>

      <Tabs value={selectedDay} onValueChange={setSelectedDay}>
        <TabsList className="w-full justify-start overflow-x-auto mb-6 bg-card">
          {DAYS_OF_WEEK.map((day) => (
            <TabsTrigger
              key={day}
              value={day}
              className="data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              {day}
            </TabsTrigger>
          ))}
        </TabsList>

        {DAYS_OF_WEEK.map((day) => (
          <TabsContent key={day} value={day}>
            {isLoading ? (
              <ScheduleSkeleton />
            ) : dayMap[day] && dayMap[day].length > 0 ? (
              <div className="space-y-4">
                {dayMap[day].map((item, index) => (
                  <Card key={index} className="p-4 bg-card border-none hover:ring-2 hover:ring-primary transition-all">
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-20 flex-shrink-0 rounded-md overflow-hidden">
                        <Image
                          src={item.poster}
                          alt={item.title}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex-1">
                        <Link href={`/anime/${item.slug}`}>
                          <h3 className="font-semibold text-white mb-1 hover:text-primary transition-colors">{item.title}</h3>
                        </Link>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <Clock className="w-3 h-3" />
                          <span>{day}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No Scheduled Anime"
                description={`No anime scheduled for ${day}`}
                icon={<Calendar className="w-16 h-16 text-gray-600 mb-4" />}
              />
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
