import type { LucideIcon } from "lucide-react";

import type uz from "@/locales/uz.json";

export type AdminMenuModule = {
  key: keyof typeof uz.menu;
  icon: LucideIcon;
  pages: { key: string; labelKey: keyof typeof uz.menu }[];
};
