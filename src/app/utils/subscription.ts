import { DAY_MS } from "@/constants/business/business.constants";
import type { Business, SubscriptionStatus } from "@/types/business.types";

export const getSubscriptionStatus = (
  business: Business,
  now = new Date(),
): SubscriptionStatus => {
  if (now < new Date(business.trial_ends_at)) return "TRIAL";

  const { subscription_starts_at: starts, subscription_ends_at: ends } =
    business;

  return starts && ends && now >= new Date(starts) && now < new Date(ends)
    ? "ACTIVE"
    : "EXPIRED";
};

export const getSubscriptionEnd = (business: Business) => {
  const status = getSubscriptionStatus(business);
  if (status === "TRIAL") return new Date(business.trial_ends_at);

  return business.subscription_ends_at
    ? new Date(business.subscription_ends_at)
    : null;
};

export const getDaysLeft = (end: Date | null) =>
  end ? Math.max(0, Math.ceil((end.getTime() - Date.now()) / DAY_MS)) : 0;

export const getExtendedEnd = (business: Business, days: number) => {
  const base = Math.max(
    Date.now(),
    new Date(business.trial_ends_at).getTime(),
    business.subscription_ends_at
      ? new Date(business.subscription_ends_at).getTime()
      : 0,
  );

  return new Date(base + days * DAY_MS);
};
