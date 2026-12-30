import type { LocalizedName } from "@/types/common.types";

export const toNameValues = (name?: LocalizedName) => ({
  name_uz: name?.uz ?? "",
  name_ru: name?.ru ?? "",
  name_uz_cryl: name?.uz_cryl ?? "",
});

export const toValue = (value?: number | null) =>
  value === null || value === undefined ? "" : String(value);
