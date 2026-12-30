import type { LocalizedName } from "@/types/common.types";
import type { AppLocale } from "@/types/i18n.types";

export const getLocalizedName = (name: LocalizedName, locale: AppLocale) =>
  name?.[locale] || name?.uz || "";
