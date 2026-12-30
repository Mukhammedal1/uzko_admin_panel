"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { ApiError, tokenStorage } from "@/api/intercept";
import { useAuthReady } from "@/composable/useAuthReady";
import { ADMIN_ROLES } from "@/constants/layout/layout.constants";
import { authService } from "@/rest/service/auth/auth.service";
import type { SignInPayload } from "@/types/auth.types";

export const authKeys = { me: ["auth", "me"] as const };

export function useMeQuery() {
  const authReady = useAuthReady();

  return useQuery({
    queryKey: authKeys.me,
    queryFn: authService.me,
    enabled: authReady,
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
}

export function useSignInMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: SignInPayload) => {
      const response = await authService.signIn(payload);
      if (!ADMIN_ROLES.includes(response.role)) {
        throw new ApiError(403, { message: "access denied!" });
      }
      return response;
    },
    onSuccess: (response) => {
      tokenStorage.set(response.access_token);
      tokenStorage.setRefresh(response.refresh_token);
      tokenStorage.setUserId(response.user_id);
      queryClient.invalidateQueries({ queryKey: authKeys.me });
    },
  });
}
