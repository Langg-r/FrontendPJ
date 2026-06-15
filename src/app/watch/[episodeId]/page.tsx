"use client";

import { use, useState, useEffect, useRef } from "react";
import { useEpisodeDetail, useAnimeDetail, useStreamingServer } from "@/hooks/useAnimeQueries";
import { useHistoryStore } from "@/store/historyStore";
import { useWatchedStore } from "@/store/watchedStore";
import { usePlayerStore } from "@/store/playerStore";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Loader2,
  AlertCircle,
} from "lucide-react";
import dynamic from "next/dynamic";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Plyr = dynamic(() => import("plyr-react").then((mod: any) => mod.default || mod), { ssr: false });

interface Server {
  id: string;
  name: string;
  url?: string;
}

const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export default function WatchPage({
  params,
  searchParams,
}: {
  params: Promise<{ episodeId: string }>;
  searchParams: Promise<{ anime?: string }>;
}) {
  const { episodeId } = use(params);
  const { anime: animeSlug } = use(searchParams);

  const { data: episodeData, isLoading: episodeLoading } = useEpisodeDetail(episodeId);
  const { data: animeData, isLoading: animeLoading } = useAnimeDetail(animeSlug || "");

  const { addOrUpdateHistory, getHistory } = useHistoryStore();
  const { addWatchedEpisode, isEpisodeWatched } = useWatchedStore();
  const { settings: playerSettings, updateSettings } = usePlayerStore();

  const [currentServerId, setCurrentServerId] = useState<string | undefined>(undefined);
  const { data: streamingUrl, isLoading: streamingUrlLoading } = useStreamingServer(currentServerId || "");

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(playerSettings.volume);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(playerSettings.playbackSpeed);
  const [showSettings, setShowSettings] = useState(false);
  const [showDownload, setShowDownload] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const playerRef = useRef<any>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);
  const watchTimeInterval = useRef<NodeJS.Timeout | null>(null);

  const currentEpisode = episodeData;
  const animeEpisodes = animeData?.episodeList || [];

  const mappedAnimeEpisodes = animeEpisodes.map(ep => ({
    id: ep.episodeId,
    episodeNumber: ep.eps,
    title: ep.title,
    thumbnail: animeData?.poster || "",
    releaseDate: ep.date,
    views: "",
  }));

  const currentEpisodeIndex = mappedAnimeEpisodes.findIndex((ep) => ep.id === episodeId);
  const currentEpisodeNumber = currentEpisodeIndex >= 0 ? mappedAnimeEpisodes[currentEpisodeIndex].episodeNumber : 0;

  const previousEpisode =
    currentEpisodeIndex > 0 ? mappedAnimeEpisodes[currentEpisodeIndex - 1] : null;
  const nextEpisodeFromList =
    currentEpisodeIndex < mappedAnimeEpisodes.length - 1
      ? mappedAnimeEpisodes[currentEpisodeIndex + 1]
      : null;

  // Use API-provided next/prev episode if available, otherwise fall back from anime episode list
  const nextEpisode = currentEpisode?.nextEpisode
    ? { id: currentEpisode.nextEpisode.episodeId, episodeNumber: currentEpisodeNumber + 1, title: currentEpisode.nextEpisode.title, thumbnail: animeData?.poster || "", releaseDate: "", views: "" }
    : nextEpisodeFromList;

  const prevEpisode = currentEpisode?.prevEpisode
    ? { id: currentEpisode.prevEpisode.episodeId, episodeNumber: currentEpisodeNumber - 1, title: currentEpisode.prevEpisode.title, thumbnail: animeData?.poster || "", releaseDate: "", views: "" }
    : previousEpisode;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const isCompleted = progress >= 95;

  useEffect(() => {
    if (currentEpisode?.server?.qualities && currentEpisode.server.qualities.length > 0) {
      const defaultQualityServers = currentEpisode.server.qualities.find(q => q.title === "720p") || currentEpisode.server.qualities[0];
      if (defaultQualityServers.serverList.length > 0) {
        setCurrentServerId(defaultQualityServers.serverList[0].serverId);
      } else {
        setError("No streaming servers available for this episode.");
      }
    } else if (currentEpisode?.defaultStreamingUrl) {
      setCurrentServerId("default"); // Use a placeholder ID for the default URL
    } else {
      setError("No streaming information available for this episode.");
    }
  }, [currentEpisode]);

  useEffect(() => {
    if (currentEpisode && animeData && duration > 0) {
      if (currentTime >= 30) {
        const historyEntry = {
          animeId: animeData.animeId || animeSlug || "",
          title: animeData.title || "Unknown",
          poster: animeData.poster || "",
          episodeId: episodeId,
          episodeNumber: currentEpisodeNumber,
          progress: currentTime,
          duration: duration,
          watchedAt: Date.now(),
        };
        addOrUpdateHistory(historyEntry);
      }

      if (isCompleted && !isEpisodeWatched(animeData.animeId || animeSlug || "", episodeId)) {
        addWatchedEpisode(animeData.animeId || animeSlug || "", {
          id: episodeId,
          episodeNumber: currentEpisodeNumber,
          title: currentEpisode.title || "",
          thumbnail: animeData.poster || "",
          releaseDate: currentEpisode.releaseTime || "",
          views: "",
        });
      }
    }
  }, [currentTime, duration, currentEpisode, animeData]);

  useEffect(() => {
    if (playerSettings.autoNext && isCompleted && nextEpisode) {
      const timer = setTimeout(() => {
        window.location.href = `/watch/${nextEpisode.id}?anime=${animeSlug}`;
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isCompleted, nextEpisode, playerSettings.autoNext, animeSlug]);

  const handlePlay = () => {
    if (playerRef.current?.plyr) {
      if (isPlaying) {
        playerRef.current.plyr.pause();
      } else {
        playerRef.current.plyr.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (time: number) => {
    if (playerRef.current?.plyr) {
      playerRef.current.plyr.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleSkipForward = () => {
    if (playerRef.current?.plyr) {
      playerRef.current.plyr.forward(10);
    }
  };

  const handleSkipBackward = () => {
    if (playerRef.current?.plyr) {
      playerRef.current.plyr.rewind(10);
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    updateSettings({ volume: newVolume });
    if (playerRef.current?.plyr) {
      playerRef.current.plyr.volume = newVolume;
    }
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
    if (playerRef.current?.plyr) {
      playerRef.current.plyr.muted = !isMuted;
    }
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    updateSettings({ playbackSpeed: speed });
    if (playerRef.current?.plyr) {
      playerRef.current.plyr.speed = speed;
    }
  };

  const handleServerChange = (serverId: string) => {
    setCurrentServerId(serverId);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    setError(null);
  };

  const handleFullscreen = () => {
    if (playerRef.current?.plyr) {
      playerRef.current.plyr.fullscreen.toggle();
    }
  };

  if (episodeLoading || animeLoading || streamingUrlLoading) {
    return (
      <div className="space-y-4 p-4">
        <Skeleton className="aspect-video w-full bg-gray-800 rounded-lg" />
        <Skeleton className="h-8 w-64 bg-gray-800" />
        <div className="flex gap-2">
          <Skeleton className="h-10 w-24 bg-gray-800" />
          <Skeleton className="h-10 w-24 bg-gray-800" />
        </div>
      </div>
    );
  }

  if (!currentEpisode) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] p-4 text-center">
        <AlertCircle className="w-16 h-16 text-gray-600 mb-4" />
        <h1 className="text-2xl font-bold text-white mb-2">Episode Not Found</h1>
        <p className="text-gray-400 mb-6">The episode you're looking for doesn't exist.</p>
        <Link href={animeSlug ? `/anime/${animeSlug}` : "/"} passHref>
          <Button className="bg-primary hover:bg-primary/90">
            {animeSlug ? "Back to Anime" : "Go Home"}
          </Button>
        </Link>
      </div>
    );
  }

  const playerOptions = {
    controls: [
      "play-large",
      "play",
      "progress",
      "current-time",
      "mute",
      "volume",
      "captions",
      "settings",
      "pip",
      "airplay",
      "fullscreen",
    ],
    settings: ["captions", "quality", "speed", "loop"],
    speed: { selected: playbackSpeed, options: PLAYBACK_SPEEDS },
    volume: volume,
    muted: isMuted,
  };

  const availableServers: Server[] = currentEpisode.server?.qualities.flatMap(q =>
    q.serverList.map(s => ({ id: s.serverId, name: `${s.title} (${q.title})` }))
  ) || [];

  if (currentEpisode.defaultStreamingUrl && availableServers.length === 0) {
    availableServers.unshift({ id: "default", name: "Default Server", url: currentEpisode.defaultStreamingUrl });
  }
  
  const currentServer = availableServers.find(s => s.id === currentServerId) || availableServers[0];

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-4">
      <div className="bg-black">
        <div className="container max-w-7xl mx-auto">
          <div className="aspect-video relative bg-black">
            {error ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
                <p className="text-white text-lg mb-4">{error}</p>
                <Button onClick={() => setError(null)} className="bg-primary hover:bg-primary/90">
                  Try Again
                </Button>
              </div>
            ) : (
              <>
                <video
                  className="w-full h-full"
                  controls
                  autoPlay={playerSettings.autoPlay}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onDurationChange={(e) => setDuration(e.currentTarget.duration)}
                  onWaiting={() => setBuffering(true)}
                  onCanPlay={() => setBuffering(false)}
                  onError={() => setError("Failed to load video. Please try a different server.")}
                >
                  <source src={currentServer?.url || streamingUrl || currentEpisode.defaultStreamingUrl || ""} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {buffering && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  </div>
                )}

                {isCompleted && nextEpisode && playerSettings.autoNext && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                    <Card className="p-6 bg-card border-gray-700 text-center">
                      <h3 className="text-white text-xl font-bold mb-2">Next Episode Starting...</h3>
                      <p className="text-gray-400 mb-4">
                        Episode {nextEpisode.episodeNumber}: {nextEpisode.title}
                      </p>
                      <Button
                        onClick={() => window.location.href = `/watch/${nextEpisode.id}?anime=${animeSlug}`}
                        className="bg-primary hover:bg-primary/90"
                      >
                        Play Now
                      </Button>
                    </Card>
                  </div>
                )}

                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleSkipBackward}
                    className="bg-black/50 hover:bg-black/70 backdrop-blur-sm"
                  >
                    <SkipBack className="w-4 h-4 mr-1" />
                    10s
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleSkipForward}
                    className="bg-black/50 hover:bg-black/70 backdrop-blur-sm"
                  >
                    10s
                    <SkipForward className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
            {animeData && (
              <>
                <Link href={`/anime/${animeSlug}`} className="hover:text-primary">
                  {animeData.title}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-white">Episode {currentEpisodeNumber}</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            {currentEpisode.title}
          </h1>
          {currentEpisode.releaseTime && (
            <p className="text-gray-400 text-sm">Released: {currentEpisode.releaseTime.replace("Release on ", "")}</p>
          )}
        </div>

        <Card className="p-4 bg-card border-none">
          <h3 className="text-white font-semibold mb-3">Servers</h3>
          <div className="flex flex-wrap gap-2">
            {availableServers.map((server) => (
              <Button
                key={server.id}
                variant={currentServer?.id === server.id ? "default" : "outline"}
                size="sm"
                onClick={() => handleServerChange(server.id)}
                className={
                  currentServer?.id === server.id
                    ? "bg-primary hover:bg-primary/90"
                    : "border-gray-700 text-white hover:bg-gray-800"
                }
              >
                {server.name}
              </Button>
            ))}
          </div>
        </Card>

        <div className="flex gap-3">
          {previousEpisode && (
            <Link href={`/watch/${previousEpisode.id}?anime=${animeSlug}`} passHref>
              <Button
                variant="outline"
                className="flex-1 border-gray-700 text-white hover:bg-gray-800"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous Episode
              </Button>
            </Link>
          )}
          {nextEpisode && (
            <Link href={`/watch/${nextEpisode.id}?anime=${animeSlug}`} passHref>
              <Button
                variant="outline"
                className="flex-1 border-gray-700 text-white hover:bg-gray-800"
              >
                Next Episode
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          )}
        </div>

        <Card className="p-4 bg-card border-none">
          <button
            onClick={() => setShowDownload(!showDownload)}
            className="flex items-center justify-between w-full text-left"
          >
            <h3 className="text-white font-semibold flex items-center gap-2">
              <Download className="w-5 h-5" />
              Download Options
            </h3>
            {showDownload ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
          {showDownload && currentEpisode.downloadUrl && currentEpisode.downloadUrl.qualities.length > 0 && (
            <div className="mt-4 space-y-3">
              {currentEpisode.downloadUrl.qualities.map((quality) => (
                  <div key={quality.title}>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">{quality.title} ({quality.size})</h4>
                  <div className="flex flex-wrap gap-2">
                    {quality.urls.map((dl) => (
                      <a key={dl.title} href={dl.url} target="_blank" rel="noopener noreferrer">
                        <Button type="button" size="sm" variant="outline" className="border-gray-700 text-white hover:bg-gray-800">
                          {dl.title}
                        </Button>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {animeData && (
          <Card className="p-4 bg-card border-none">
            <h3 className="text-white font-semibold mb-3">About this Anime</h3>
            <div className="flex gap-4">
              {animeData.poster && (
                <div className="relative w-24 h-36 flex-shrink-0 rounded overflow-hidden">
                  <Image
                    src={animeData.poster}
                    alt={animeData.title || "Anime"}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex-1">
                <Link
                  href={`/anime/${animeSlug}`}
                  className="text-lg font-bold text-white hover:text-primary mb-2 block"
                >
                  {animeData.title}
                </Link>
                <p className="text-gray-400 text-sm line-clamp-3 mb-2">
                  {animeData.synopsis}
                </p>
                <div className="flex flex-wrap gap-2">
                  {animeData.genreList?.slice(0, 3).map((genre) => (
                    <span
                      key={genre.genreId}
                      className="text-xs px-2 py-1 bg-gray-800 text-gray-300 rounded"
                    >
                      {genre.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
