"use client";

import { use, useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useEpisodeDetail, useAnimeDetail, useStreamingServer } from "@/hooks/useAnimeQueries";
import { useHistoryStore } from "@/store/historyStore";
import { useWatchedStore } from "@/store/watchedStore";
import { usePlayerStore } from "@/store/playerStore";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  SkipForward,
  SkipBack,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ListVideo,
  Play,
} from "lucide-react";
import { formatSynopsis, isM3U8, isMP4 } from "@/lib/utils";

interface Server {
  id: string;
  name: string;
  quality?: string;
  url?: string;
}

const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const HISTORY_SAVE_INTERVAL_MS = 15000;
const QUALITY_PRIORITY = ["1080p", "720p", "480p", "360p"];

export default function WatchPage({
  params,
  searchParams,
}: {
  params: Promise<{ episodeId: string }>;
  searchParams: Promise<{ anime?: string }>;
}) {
  const router = useRouter();
  const { episodeId } = use(params);
  const { anime: animeSlug } = use(searchParams);

  const { data: episodeData, isLoading: episodeLoading } = useEpisodeDetail(episodeId);
  const { data: animeData, isLoading: animeLoading } = useAnimeDetail(animeSlug || "");

  const { addOrUpdateHistory, history } = useHistoryStore();
  const { addWatchedEpisode, isEpisodeWatched, watchedEpisodes } = useWatchedStore();
  const { settings: playerSettings } = usePlayerStore();

  const [currentServerId, setCurrentServerId] = useState<string | undefined>(undefined);
  const { data: streamingUrl, isLoading: streamingUrlLoading, error: streamingError } = useStreamingServer(currentServerId || "");
  const streamingErrorRef = useRef(streamingError);
  streamingErrorRef.current = streamingError;

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(playerSettings.volume);
  const [isMuted, setIsMuted] = useState(false);
  const [showDownload, setShowDownload] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showEpisodes, setShowEpisodes] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastHistorySaveRef = useRef(0);

  const currentEpisode = episodeData;
  const animeEpisodes = animeData?.episodeList || [];
  const animeId = animeData?.animeId || animeSlug || "";
  const animeWatchedList = watchedEpisodes[animeId] || [];
  const watchedEpisodeMap = new Map(animeWatchedList.map((ep) => [ep.id, ep]));
  const currentHistory = history.find((h) => h.animeId === animeId && h.episodeId === episodeId);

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

  const nextEpisode = currentEpisode?.nextEpisode
    ? { id: currentEpisode.nextEpisode.episodeId, episodeNumber: currentEpisodeNumber + 1, title: currentEpisode.nextEpisode.title, thumbnail: animeData?.poster || "", releaseDate: "", views: "" }
    : nextEpisodeFromList;

  const prevEpisode = currentEpisode?.prevEpisode
    ? { id: currentEpisode.prevEpisode.episodeId, episodeNumber: currentEpisodeNumber - 1, title: currentEpisode.prevEpisode.title, thumbnail: animeData?.poster || "", releaseDate: "", views: "" }
    : previousEpisode;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const isCompleted = progress >= 95;

  useEffect(() => {
    if (!currentEpisode) return;
    if (currentEpisode.server?.qualities && currentEpisode.server.qualities.length > 0) {
      const preferred =
        QUALITY_PRIORITY.map((q) => currentEpisode.server!.qualities.find((qq) => qq.title === q)).find(
          (q) => q && q.serverList.length > 0
        ) || currentEpisode.server.qualities.find((q) => q.serverList.length > 0);
      if (preferred && preferred.serverList.length > 0) {
        setCurrentServerId(preferred.serverList[0].serverId);
      } else {
        setError("No streaming servers available for this episode.");
      }
    } else if (currentEpisode.defaultStreamingUrl) {
      setCurrentServerId("default");
    } else {
      setError("No streaming information available for this episode.");
    }
    setCurrentTime(0);
    setDuration(0);
    lastHistorySaveRef.current = 0;
  }, [episodeId, currentEpisode]);

  useEffect(() => {
    if (!currentEpisode || !animeData || duration <= 0) return;
    const now = Date.now();
    if (currentTime < 30) return;
    if (now - lastHistorySaveRef.current < HISTORY_SAVE_INTERVAL_MS) return;
    lastHistorySaveRef.current = now;

    const animeId = animeData.animeId || animeSlug || "";
    addOrUpdateHistory({
      animeId,
      title: animeData.title || "Unknown",
      poster: animeData.poster || "",
      episodeId,
      episodeNumber: currentEpisodeNumber,
      progress: currentTime,
      duration,
      watchedAt: now,
    });

    if (isCompleted && !isEpisodeWatched(animeId, episodeId)) {
      addWatchedEpisode(animeId, {
        id: episodeId,
        episodeNumber: currentEpisodeNumber,
        title: currentEpisode.title || "",
        thumbnail: animeData.poster || "",
        releaseDate: currentEpisode.releaseTime || "",
        views: "",
      });
    }
  }, [currentTime, duration, currentEpisode, animeData]);

  useEffect(() => {
    if (playerSettings.autoNext && isCompleted && nextEpisode) {
      const timer = setTimeout(() => {
        router.push(`/watch/${nextEpisode.id}?anime=${animeSlug}`);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isCompleted, nextEpisode, playerSettings.autoNext, animeSlug, router]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = volume;
    v.muted = isMuted;
  }, [volume, isMuted, currentServerId]);

  const handleSkipForward = () => {
    const v = videoRef.current;
    if (v) v.currentTime = Math.min(v.currentTime + 10, duration || v.currentTime + 10);
  };

  const handleSkipBackward = () => {
    const v = videoRef.current;
    if (v) v.currentTime = Math.max(v.currentTime - 10, 0);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    const v = videoRef.current;
    if (v) v.volume = newVolume;
  };

  const handleMuteToggle = () => {
    setIsMuted(prev => {
      const next = !prev;
      const v = videoRef.current;
      if (v) v.muted = next;
      return next;
    });
  };

  const handleServerChange = (serverId: string) => {
    setCurrentServerId(serverId);
    setCurrentTime(0);
    setDuration(0);
    setError(null);
  };

  useEffect(() => {
    if (streamingError && currentServerId && currentServerId !== "default") {
      setError(`Failed to load server. Try another one.`);
    }
  }, [streamingError, currentServerId]);

  const serverGroups = useMemo<{ quality: string; servers: Server[] }[]>(() => {
    if (!currentEpisode?.server?.qualities) return [];
    return currentEpisode.server.qualities
      .map((q) => ({
        quality: q.title,
        servers: q.serverList.map((s) => ({
          id: s.serverId,
          name: s.title,
          quality: q.title,
        })),
      }))
      .filter((g) => g.servers.length > 0);
  }, [currentEpisode]);

  const availableServers: Server[] = useMemo(
    () => serverGroups.flatMap((g) => g.servers),
    [serverGroups]
  );

  const currentServer = useMemo(
    () => availableServers.find(s => s.id === currentServerId) || availableServers[0],
    [availableServers, currentServerId]
  );

  const rawSrc = currentServer?.url || streamingUrl || currentEpisode?.defaultStreamingUrl || "";
  const isDirectVideo = isMP4(rawSrc) || isM3U8(rawSrc);
  const isHls = isM3U8(rawSrc);

  useEffect(() => {
    if (!isHls || !rawSrc) return;
    const video = videoRef.current;
    if (!video) return;
    let hls: any = null;
    let cancelled = false;

    const canNativeHls = video.canPlayType("application/vnd.apple.mpegurl") !== "";

    const attach = async () => {
      if (canNativeHls) {
        video.src = rawSrc;
        return;
      }
      try {
        const mod = await import("hls.js");
        if (cancelled) return;
        const Hls = mod.default;
        if (!Hls.isSupported()) {
          video.src = rawSrc;
          return;
        }
        hls = new Hls({ enableWorker: true });
        hls.loadSource(rawSrc);
        hls.attachMedia(video);
        hls.on(Hls.Events.ERROR, (_event: any, data: any) => {
          if (data?.fatal) {
            setError(`Playback error: ${data.details || data.type}. Try another server.`);
          }
        });
      } catch (err) {
        const detail = err instanceof Error ? err.message : String(err);
        setError(`Failed to load HLS player: ${detail}`);
      }
    };

    attach();

    return () => {
      cancelled = true;
      if (hls) {
        try {
          hls.destroy();
        } catch {
          /* noop */
        }
      }
    };
  }, [isHls, rawSrc]);

  if (episodeLoading || animeLoading || streamingUrlLoading) {
    return (
      <div className="space-y-4 p-4">
        <Skeleton className="aspect-video w-full bg-foreground/15 rounded-lg" />
        <Skeleton className="h-8 w-64 bg-foreground/15" />
        <div className="flex gap-2">
          <Skeleton className="h-10 w-24 bg-foreground/15" />
          <Skeleton className="h-10 w-24 bg-foreground/15" />
        </div>
      </div>
    );
  }

  if (!currentEpisode) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] p-4 text-center">
        <AlertCircle className="w-16 h-16 text-gray-600 mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2">Episode Not Found</h1>
        <p className="text-gray-400 mb-6">The episode you're looking for doesn't exist.</p>
        <Link href={animeSlug ? `/anime/${animeSlug}` : "/"} passHref>
          <Button className="bg-primary hover:bg-primary/90">
            {animeSlug ? "Back to Anime" : "Go Home"}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-4">
      <div className="bg-black">
        <div className="container max-w-7xl mx-auto">
          <div className="aspect-video relative bg-black">
            {error ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
                <p className="text-foreground text-lg mb-4">{error}</p>
                <Button onClick={() => setError(null)} className="bg-primary hover:bg-primary/90">
                  Try Again
                </Button>
              </div>
            ) : !rawSrc ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-foreground/60">Select a server to start playback</p>
              </div>
            ) : isDirectVideo ? (
              isHls ? (
                <video
                  ref={videoRef}
                  className="w-full h-full"
                  controls
                  autoPlay={playerSettings.autoPlay}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onDurationChange={(e) => setDuration(e.currentTarget.duration)}
                  onWaiting={() => setBuffering(true)}
                  onCanPlay={() => setBuffering(false)}
                  onError={() => setError("Failed to load video. Please try a different server.")}
                  onVolumeChange={(e) => {
                    setVolume(e.currentTarget.volume);
                    setIsMuted(e.currentTarget.muted);
                  }}
                />
              ) : (
                <video
                  ref={videoRef}
                  className="w-full h-full"
                  controls
                  autoPlay={playerSettings.autoPlay}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onDurationChange={(e) => setDuration(e.currentTarget.duration)}
                  onWaiting={() => setBuffering(true)}
                  onCanPlay={() => setBuffering(false)}
                  onError={() => setError("Failed to load video. Please try a different server.")}
                  onVolumeChange={(e) => {
                    setVolume(e.currentTarget.volume);
                    setIsMuted(e.currentTarget.muted);
                  }}
                >
                  <source src={rawSrc} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )
            ) : (
              <iframe
                key={rawSrc}
                src={rawSrc}
                title="Video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full bg-black border-0"
              />
            )}

            {isDirectVideo && buffering && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 pointer-events-none">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
              </div>
            )}

            {isDirectVideo && isCompleted && nextEpisode && playerSettings.autoNext && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                <Card className="p-6 bg-secondary-background border-border text-center">
                  <h3 className="text-foreground text-xl font-bold mb-2">Next Episode Starting...</h3>
                  <p className="text-gray-400 mb-4">
                    Episode {nextEpisode.episodeNumber}: {nextEpisode.title}
                  </p>
                  <Button
                    onClick={() => router.push(`/watch/${nextEpisode.id}?anime=${animeSlug}`)}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Play Now
                  </Button>
                </Card>
              </div>
            )}

            {isDirectVideo && (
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
            <span className="text-foreground">Episode {currentEpisodeNumber}</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {currentEpisode.title || `Episode ${currentEpisodeNumber}`}
          </h1>
          {currentEpisode.releaseTime && (
            <p className="text-gray-400 text-sm">Released: {currentEpisode.releaseTime.replace("Release on ", "")}</p>
          )}
        </div>

        {serverGroups.length > 0 ? (
          <Card className="p-4 bg-secondary-background border-2 border-border">
            <h3 className="text-foreground font-semibold mb-3">Servers</h3>
            <div className="space-y-3">
              {serverGroups.map((group) => {
                const isCurrentQuality = group.servers.some((s) => s.id === currentServerId);
                return (
                  <div key={group.quality}>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={
                          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold " +
                          (isCurrentQuality
                            ? "bg-primary text-foreground"
                            : "bg-secondary-background text-foreground/70 hover:bg-main hover:text-main-foreground")
                        }
                      >
                        {group.quality}
                      </span>
                      {isCurrentQuality && (
                        <span className="text-[10px] uppercase tracking-wider text-primary">Playing</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.servers.map((server) => (
                        <Button
                          key={server.id}
                          variant={currentServerId === server.id ? "default" : "noShadow"}
                          size="sm"
                          onClick={() => handleServerChange(server.id)}
                          className={
                            currentServerId === server.id
                              ? "bg-primary hover:bg-primary/90 text-foreground"
                              : "border-border bg-secondary-background text-foreground/80 hover:bg-main hover:text-main-foreground hover:border-border"
                          }
                        >
                          {server.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        ) : currentEpisode?.defaultStreamingUrl ? (
          <Card className="p-4 bg-secondary-background border-2 border-border">
            <h3 className="text-foreground font-semibold mb-3">Servers</h3>
            <Button
              variant="default"
              size="sm"
              onClick={() => handleServerChange("default")}
              className="bg-primary hover:bg-primary/90 text-foreground"
            >
              Default Server
            </Button>
          </Card>
        ) : null}

        {animeEpisodes.length > 0 && (
          <Card className="p-4 bg-secondary-background border-2 border-border">
            <button
              onClick={() => setShowEpisodes((v) => !v)}
              className="flex items-center justify-between w-full text-left mb-3"
            >
              <h3 className="text-foreground font-semibold flex items-center gap-2">
                <ListVideo className="w-5 h-5" />
                Episodes
                <span className="text-xs font-normal text-gray-400 ml-1">
                  {animeEpisodes.length}
                </span>
              </h3>
              {showEpisodes ? (
                <ChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </button>
            {showEpisodes && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 max-h-[480px] overflow-y-auto pr-1">
                {animeEpisodes.map((ep) => {
                  const isCurrent = ep.episodeId === episodeId;
                  const watched = watchedEpisodeMap.get(ep.episodeId);
                  const hist = history.find(
                    (h) => h.animeId === animeId && h.episodeId === ep.episodeId
                  );
                  const progressPct =
                    hist && hist.duration > 0
                      ? Math.min(100, Math.round((hist.progress / hist.duration) * 100))
                      : 0;
                  return (
                    <Link
                      key={ep.episodeId}
                      href={`/watch/${ep.episodeId}?anime=${animeSlug}`}
                      className={
                        "group relative flex flex-col items-center justify-center rounded-xl border px-2 py-3 text-center transition-all overflow-hidden " +
                        (isCurrent
                          ? "border-primary bg-primary/15 text-foreground shadow-lg shadow-primary/20"
                          : watched
                            ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-100 hover:bg-emerald-500/10"
                            : "border-border bg-secondary-background text-foreground/80 hover:bg-main hover:text-main-foreground hover:border-border")
                      }
                    >
                      {progressPct > 0 && progressPct < 100 && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-accent"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider opacity-70 mb-1">
                        {watched && <CheckCircle2 className="w-3 h-3" />}
                        {isCurrent && <Play className="w-3 h-3 fill-current" />}
                        <span>EP {ep.eps}</span>
                      </div>
                      <span className="text-xs font-medium line-clamp-2 leading-tight">
                        {ep.title?.replace(new RegExp(`^.*Episode ${ep.eps}\\s*[-:]?\\s*`, "i"), "").trim() || `Episode ${ep.eps}`}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </Card>
        )}

        <div className="flex gap-3">
          {prevEpisode && (
            <Link href={`/watch/${prevEpisode.id}?anime=${animeSlug}`} passHref>
              <Button
                variant="neutral"
                className="flex-1 border-border text-foreground hover:bg-main hover:text-main-foreground"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous Episode
              </Button>
            </Link>
          )}
          {nextEpisode && (
            <Link href={`/watch/${nextEpisode.id}?anime=${animeSlug}`} passHref>
              <Button
                variant="neutral"
                className="flex-1 border-border text-foreground hover:bg-main hover:text-main-foreground"
              >
                Next Episode
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          )}
        </div>

        <Card className="p-4 bg-secondary-background border-2 border-border">
          <button
            onClick={() => setShowDownload(!showDownload)}
            className="flex items-center justify-between w-full text-left"
          >
            <h3 className="text-foreground font-semibold flex items-center gap-2">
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
                        <Button type="button" size="sm" variant="neutral" className="border-border text-foreground hover:bg-main hover:text-main-foreground">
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
          <Card className="p-4 bg-secondary-background border-2 border-border">
            <h3 className="text-foreground font-semibold mb-3">About this Anime</h3>
            <div className="flex gap-4">
              {animeData.poster && (
                <div className="relative w-24 h-36 flex-shrink-0 rounded overflow-hidden">
                  <Image
                    src={animeData.poster}
                    alt={animeData.title || "Anime"}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex-1">
                <Link
                  href={`/anime/${animeSlug}`}
                  className="text-lg font-bold text-foreground hover:text-primary mb-2 block"
                >
                  {animeData.title}
                </Link>
                <p className="text-gray-400 text-sm line-clamp-3 mb-2 whitespace-pre-line">
                  {formatSynopsis(animeData.synopsis)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {animeData.genreList?.slice(0, 3).map((genre) => (
                    <span
                      key={genre.genreId}
                      className="text-xs px-2 py-1 bg-foreground/20 text-foreground/70 rounded"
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
