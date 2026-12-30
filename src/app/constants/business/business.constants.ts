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
