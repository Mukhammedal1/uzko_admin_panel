import { BellRing, BookOpen, Building2, ShieldCheck } from "lucide-react";

import type { AdminMenuModule } from "@/types/menu.types";

export const ADMIN_MENU: AdminMenuModule[] = [
  {
    key: "businesses",
    icon: Building2,
    pages: [
      { key: "list", labelKey: "businessList" },
      { key: "products", labelKey: "businessProducts" },
    ],
  },
  {
    key: "access",
    icon: ShieldCheck,
    pages: [
      { key: "modules", labelKey: "modules" },
      { key: "pages", labelKey: "pages" },
      { key: "permissions", labelKey: "permissions" },
    ],
  },
  {
    key: "references",
    icon: BookOpen,
    pages: [
      { key: "units", labelKey: "units" },
      { key: "currencies", labelKey: "currencies" },
      { key: "regions", labelKey: "regions" },
      { key: "towns", labelKey: "towns" },
      { key: "agents", labelKey: "agents" },
    ],
  },
  {
    key: "system",
    icon: BellRing,
    pages: [{ key: "broadcast", labelKey: "broadcast" }],
  },
];
