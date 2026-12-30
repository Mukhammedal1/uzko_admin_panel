export type AuthTokens = {
  accessToken: string;
  refreshToken?: string;
  userId?: number;
};

export type UserRole =
  "SUPERADMIN" | "ADMIN" | "BUSINESS_OWNER" | "BUSINESS_EMPLOYEE";

export type SignInPayload = { phone_number: string; password: string };

export type SignInResponse = {
  user_id: number;
  role: UserRole;
  access_token: string;
  refresh_token: string;
};

export type MeResponse = {
  user_id: number;
  role: UserRole;
  SUPERADMIN?: { name?: string } | null;
  ADMIN?: { name?: string } | null;
};
