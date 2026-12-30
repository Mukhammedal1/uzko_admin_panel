"use client";

import { useRouter } from "next/router";
import { useEffect, type ReactNode } from "react";

import { useAuthStatus } from "@/composable/useAuthReady";
import { useLogout } from "@/composable/useLogout";
import {
  ADMIN_ROLES,
  LAYOUT_LOGIN_PATH,
} from "@/constants/layout/layout.constants";
import { useMeQuery } from "@/rest/query/auth/auth.query";

export function DefaultRouteGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const status = useAuthStatus();
  const logout = useLogout();
  const me = useMeQuery();
  const forbidden = Boolean(me.data && !ADMIN_ROLES.includes(me.data.role));

  useEffect(() => {
    if (status === "anonymous") router.replace(LAYOUT_LOGIN_PATH);
  }, [status, router]);

  useEffect(() => {
    if (forbidden) logout();
  }, [forbidden, logout]);

  return status === "authenticated" && !forbidden ? children : null;
}
