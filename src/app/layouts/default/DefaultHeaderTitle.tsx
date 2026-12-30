"use client";

import { useTranslations } from "next-intl";

import { useCurrentPath } from "@/composable/useCurrentPath";
import { ADMIN_MENU } from "@/constants/menu/menu.constants";

export function DefaultHeaderTitle() {
  const t = useTranslations("menu");
  const pathname = useCurrentPath();
  const active = ADMIN_MENU.find((module) =>
    pathname.startsWith(`/${module.key}/`),
  );
  const page = active?.pages.find(
    (item) => pathname === `/${active.key}/${item.key}`,
  );

  if (!active || !page) return null;

  const Icon = active.icon;

  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="hidden size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary sm:flex">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-xs text-muted-foreground">
          {t(active.key)}
        </p>
        <h1 className="truncate text-base font-semibold">{t(page.labelKey)}</h1>
      </div>
    </div>
  );
}
