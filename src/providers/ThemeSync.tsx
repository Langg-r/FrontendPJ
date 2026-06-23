"use client";

import { useEffect } from "react";
import { useThemeStore, getResolvedTheme } from "@/store/themeStore";

export function ThemeSync() {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const resolved = getResolvedTheme(theme);
      root.classList.toggle("dark", resolved === "dark");
    };
    apply();

    if (theme !== "system") return;
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    mql.addEventListener("change", apply);
    return () => mql.removeEventListener("change", apply);
  }, [theme]);

  return null;
}
