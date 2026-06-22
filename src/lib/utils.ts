import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatSynopsis(
  syn: string | { paragraphs?: string[]; connections?: string[] } | null | undefined
): string {
  if (!syn) return "";
  if (typeof syn === "string") return syn;
  if (Array.isArray(syn.paragraphs)) return syn.paragraphs.join("\n\n");
  return "";
}

export function isM3U8(url: string): boolean {
  return /\.m3u8(\?|$)/i.test(url);
}

export function isMP4(url: string): boolean {
  return /\.mp4(\?|$)/i.test(url);
}
