import type { BusinessCurrencyRef } from "@/types/business.types";

export const formatQuantity = (value: string) => {
  const [integer, fraction = ""] = value.split(".");
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const trimmed = fraction.replace(/0+$/, "");

  return trimmed ? `${grouped}.${trimmed}` : grouped;
};

export const formatPrice = (
  value: string | null,
  ref: BusinessCurrencyRef | null,
) => {
  if (value === null) return "—";
  const unit = ref?.currency?.symbol || ref?.currency?.name || "";

  return `${formatQuantity(value)} ${unit}`.trim();
};
