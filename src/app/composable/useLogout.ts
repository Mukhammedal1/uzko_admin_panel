"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useCallback } from "react";

import { tokenStorage } from "@/api/intercept";
import { LAYOUT_LOGIN_PATH } from "@/constants/layout/layout.constants";
import { authService } from "@/rest/service/auth/auth.service";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useCallback(() => {
    if (tokenStorage.get()) authService.signOut().catch(() => undefined);
    tokenStorage.clear();
    queryClient.clear();
    router.replace(LAYOUT_LOGIN_PATH);
  }, [router, queryClient]);
}
