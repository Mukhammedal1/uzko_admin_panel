export const DAY_MS = 86_400_000;
export const EXTEND_DAY_PRESETS = [30, 90, 180, 365];
export const EXTEND_MAX_DAYS = 3660;
export const SUBSCRIPTION_FILTERS = [
  "ALL",
  "TRIAL",
  "ACTIVE",
  "EXPIRED",
] as const;
export const SUBSCRIPTION_TONES = {
  TRIAL: "bg-primary/10 text-primary",
  ACTIVE: "bg-success/10 text-success",
  EXPIRED: "bg-destructive/10 text-destructive",
};
export const PASSWORD_MIN_LENGTH = 6;
export const PASSWORD_PATTERN = /^(?=.*\p{L})(?=.*\d).+$/u;
export const BUSINESS_USER_TABS = ["permissions", "account"] as const;
export const BUSINESS_STATE_OPTIONS = [
  { value: "true", labelKey: "enabled" },
  { value: "false", labelKey: "blocked" },
] as const;
export const PRODUCT_TABS = ["activeProducts", "deletedProducts"] as const;
export const SEARCH_DEBOUNCE_MS = 300;
export const PRODUCT_PRICE_KEYS = [
  "purchase_price",
  "retail_price",
  "wholesale_price",
] as const;
