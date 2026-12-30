export type SubscriptionStatus = "TRIAL" | "ACTIVE" | "EXPIRED";

export type Business = {
  id: number;
  company_name: string;
  address?: string | null;
  agent_id: number | null;
  region_id: number | null;
  town_id: number | null;
  is_active: boolean;
  max_users: number;
  users_count?: number;
  trial_ends_at: string;
  subscription_starts_at: string | null;
  subscription_ends_at: string | null;
  created_at: string;
};

export type BusinessPayload = { company_name: string; address?: string };
