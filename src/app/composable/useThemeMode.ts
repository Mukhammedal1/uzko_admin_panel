"use client";

import { useTheme } from "next-themes";

import type { ThemeMode } from "@/types/theme.types";

export function useThemeMode() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return {
    theme: (theme === "dark" ? "dark" : "light") as ThemeMode,
    resolvedTheme: (resolvedTheme === "dark" ? "dark" : "light") as ThemeMode,
    setTheme: (value: ThemeMode) => setTheme(value),
  };
}
