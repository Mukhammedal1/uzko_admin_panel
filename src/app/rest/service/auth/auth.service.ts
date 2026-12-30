import { http } from "@/api/intercept";
import type {
  MeResponse,
  SignInPayload,
  SignInResponse,
} from "@/types/auth.types";

export const authService = {
  signIn: (payload: SignInPayload) =>
    http.post<SignInResponse>("/auth/signin", payload, { auth: false }),
  signOut: () => http.post<unknown>("/auth/signout", {}),
  me: () => http.get<MeResponse>("/auth/me"),
};
