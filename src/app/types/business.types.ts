import type { Module, Page, Permission } from "@/types/access.types";
import type { LocalizedName } from "@/types/common.types";

export type BusinessUser = {
  id: number;
  phone_number: string;
  user_type: "BUSINESS_OWNER" | "BUSINESS_EMPLOYEE";
  is_active: boolean;
  employee: { full_name: string } | null;
  permissions: { id: number; key: string; name: LocalizedName }[];
};

export type BusinessDetail = Business & { users: BusinessUser[] };

export type BusinessUserChanges = {
  permission_ids?: number[];
  phone_number?: string;
  password?: string;
  is_active?: boolean;
};

export type BusinessUserPayload = {
  businessId: number;
  userId: number;
  changes: BusinessUserChanges;
};

export type PermissionGroup = {
  module: Module;
  pages: { page: Page | null; permissions: Permission[] }[];
};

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

export type BusinessPayload = {
  company_name: string;
  address?: string;
  max_users?: number;
  is_active?: boolean;
};

export type BusinessCurrencyRef = {
  currency: { name: string; symbol: string | null } | null;
};

export type BusinessProductVariant = {
  purchase_price: string | null;
  purchase_price_currency: BusinessCurrencyRef | null;
  retail_price: string | null;
  retail_price_currency: BusinessCurrencyRef | null;
  wholesale_price: string | null;
  wholesale_price_currency: BusinessCurrencyRef | null;
  id: number;
  name: string;
  artikul: string;
  quantity: string;
  deleted_at: string | null;
};

export type BusinessProduct = {
  id: number;
  name: string | null;
  created_at: string;
  deleted_at: string | null;
  category: { name: string } | null;
  unit: { name: string } | null;
  variants: BusinessProductVariant[];
};

export type BusinessProductsParams = {
  businessId: number;
  page: number;
  limit: number;
  search: string;
  deleted: boolean;
};

export type HardDeleteProductsPayload = {
  businessId: number;
  product_ids?: number[];
  all?: boolean;
  force?: boolean;
};

export type HardDeleteProductsResult = {
  deleted: number;
  skipped_ids: number[];
};
