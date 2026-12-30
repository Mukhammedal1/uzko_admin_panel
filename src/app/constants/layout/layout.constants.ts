import type { LayoutLanguage } from "@/types/layout.types";

export const LAYOUT_BRAND = "UZKO Admin";
export const LAYOUT_LOGIN_PATH = "/login";
export const LAYOUT_HOME_PATH = "/businesses/list";
export const ADMIN_ROLES: string[] = ["SUPERADMIN", "ADMIN"];
export const SUPERADMIN_ROLE = "SUPERADMIN";

export const LAYOUT_LANGUAGES = [
  { code: "uz", intl: "uz", label: "UZB", title: "O'zbekcha" },
  { code: "ru", intl: "ru", label: "RUS", title: "Русский" },
  { code: "uz_cryl", intl: "uz-Cyrl", label: "ЎЗБ", title: "Ўзбекча" },
] as const satisfies readonly LayoutLanguage[];
