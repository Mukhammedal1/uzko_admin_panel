"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/component/ui/button";
import { useThemeMode } from "@/composable/useThemeMode";

export function DefaultThemeButton() {
  const t = useTranslations("layout");
  const { resolvedTheme, setTheme } = useThemeMode();
  const next = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon-lg"
      aria-label={t("theme")}
      title={t("theme")}
      onClick={() => setTheme(next)}
    >
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </Button>
  );
}
