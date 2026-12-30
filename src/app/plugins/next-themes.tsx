"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect, type ReactNode } from "react";

function ThemeModeMigration() {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (theme === "system") setTheme("light");
  }, [theme, setTheme]);

  return null;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <ThemeModeMigration />
      {children}
    </NextThemesProvider>
  );
}
