"use client";

import { LogOut, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/component/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/component/ui/popover";
import { useLogout } from "@/composable/useLogout";
import { useMeQuery } from "@/rest/query/auth/auth.query";

export function DefaultUserMenu() {
  const t = useTranslations("layout");
  const logout = useLogout();
  const me = useMeQuery();
  const name = me.data?.SUPERADMIN?.name ?? me.data?.ADMIN?.name;

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="h-9 max-w-48 gap-2 px-2.5"
            aria-label={t("account")}
          />
        }
      >
        <UserRound />
        <span className="hidden truncate sm:inline">
          {name ?? t("account")}
        </span>
      </PopoverTrigger>
      <PopoverContent align="end" className="flex w-56 flex-col gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{name ?? t("account")}</p>
          <p className="truncate text-xs text-muted-foreground">
            {me.data?.role}
          </p>
        </div>
        <Button type="button" variant="outline" size="lg" onClick={logout}>
          <LogOut />
          {t("logout")}
        </Button>
      </PopoverContent>
    </Popover>
  );
}
