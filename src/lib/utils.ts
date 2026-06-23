import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatSynopsis(
  text?: string | { paragraphs?: string[]; connections?: string[] } | null
): string {
  if (!text) return ""
  if (typeof text === "string") {
    return text.replace(/\s+/g, " ").trim()
  }
  const paragraphs = Array.isArray(text.paragraphs) ? text.paragraphs : []
  const connections = Array.isArray(text.connections) ? text.connections : []
  return [...paragraphs, ...connections]
    .filter(Boolean)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .join("\n\n")
    .trim()
}

export function isM3U8(url?: string | null): boolean {
  if (!url) return false
  return /\.m3u8($|\?)/i.test(url)
}

export function isMP4(url?: string | null): boolean {
  if (!url) return false
  return /\.mp4($|\?)/i.test(url)
}
