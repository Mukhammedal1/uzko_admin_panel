"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";

import { useCurrentPath } from "@/composable/useCurrentPath";
import { LAYOUT_BRAND } from "@/constants/layout/layout.constants";
import { ADMIN_MENU } from "@/constants/menu/menu.constants";
import { cn } from "@/lib/utils";

type DefaultSidebarNavProps = {
  onNavigate?: () => void;
};

export function DefaultSidebarNav({ onNavigate }: DefaultSidebarNavProps) {
  const t = useTranslations("menu");
  const pathname = useCurrentPath();

  return (
    <nav
      aria-label={LAYOUT_BRAND}
      className="min-h-0 flex-1 overflow-y-auto p-2"
    >
      <ul className="flex flex-col gap-4">
        {ADMIN_MENU.map((module) => {
          const Icon = module.icon;
          return (
            <li key={module.key}>
              <p className="flex items-center gap-2 px-3 pb-1 text-xs font-semibold tracking-wide uppercase opacity-60">
                <Icon className="size-3.5 shrink-0" />
                <span className="truncate">{t(module.key)}</span>
              </p>
              <ul className="flex flex-col gap-0.5">
                {module.pages.map((page) => {
                  const href = `/${module.key}/${page.key}`;
                  const active = pathname === href;
                  return (
                    <li key={page.key}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        onClick={onNavigate}
                        className={cn(
                          "flex min-h-10 items-center rounded-lg px-3 py-2 transition-colors duration-150 motion-reduce:transition-none",
                          active
                            ? "bg-sidebar-primary font-medium text-sidebar-primary-foreground"
                            : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        )}
                      >
                        {t(page.labelKey)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
