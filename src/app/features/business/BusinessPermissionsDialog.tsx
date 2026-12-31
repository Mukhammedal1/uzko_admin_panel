"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { BaseChips } from "@/component/base/chips/BaseChips";
import { BaseSelect } from "@/component/base/select/BaseSelect";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/component/ui/dialog";
import { BUSINESS_USER_TABS } from "@/constants/business/business.constants";
import { BusinessPermissionChecklist } from "@/features/business/BusinessPermissionChecklist";
import { BusinessUserAccountForm } from "@/features/business/BusinessUserAccountForm";
import {
  moduleQuery,
  pageQuery,
  permissionQuery,
} from "@/rest/query/access/access.query";
import {
  useBusinessDetailQuery,
  useUpdateBusinessUserMutation,
} from "@/rest/query/business/business.query";
import type { Business } from "@/types/business.types";
import { groupPermissions } from "@/utils/permissions";

type BusinessPermissionsDialogProps = {
  business: Business;
  onClose: () => void;
};

export function BusinessPermissionsDialog({
  business,
  onClose,
}: BusinessPermissionsDialogProps) {
  const t = useTranslations("business");
  const tCommon = useTranslations("common");
  const detail = useBusinessDetailQuery(business.id);
  const modules = moduleQuery.useList();
  const pages = pageQuery.useList();
  const permissions = permissionQuery.useList();
  const update = useUpdateBusinessUserMutation();
  const [userId, setUserId] = useState("");
  const [tab, setTab] = useState<string>(BUSINESS_USER_TABS[0]);

  const users = [...(detail.data?.users ?? [])].sort(
    (a, b) =>
      Number(b.user_type === "BUSINESS_OWNER") -
      Number(a.user_type === "BUSINESS_OWNER"),
  );
  const user = users.find((item) => String(item.id) === userId) ?? users[0];
  const loading =
    detail.isPending ||
    modules.isPending ||
    pages.isPending ||
    permissions.isPending;
  const groups = groupPermissions(
    (permissions.data ?? []).filter(
      (item) => item.permission_type === "BUSINESS",
    ),
    modules.data ?? [],
    pages.data ?? [],
  );

  return (
    <Dialog open onOpenChange={(next) => (next ? null : onClose())}>
      <DialogContent className="flex h-[85dvh] flex-col gap-3 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="truncate pr-8">
            {t("usersAndPermissions")} — {business.company_name}
          </DialogTitle>
        </DialogHeader>
        {loading || !user ? (
          <p className="m-auto text-muted-foreground">
            {tCommon(loading ? "loading" : "empty")}
          </p>
        ) : (
          <>
            <BaseSelect
              id="business-user"
              label={t("user")}
              value={String(user.id)}
              options={users.map((item) => ({
                value: String(item.id),
                label: `${item.employee?.full_name ?? item.phone_number} · ${t(item.user_type)}`,
              }))}
              triggerClassName="h-10"
              onChange={setUserId}
            />
            <BaseChips
              ariaLabel={t("usersAndPermissions")}
              value={tab}
              items={BUSINESS_USER_TABS.map((key) => ({ key, label: t(key) }))}
              onChange={setTab}
            />
            {tab === "account" ? (
              <BusinessUserAccountForm
                key={`${user.id}-${user.phone_number}-${user.is_active}`}
                user={user}
                pending={update.isPending}
                onSave={(changes, onSaved) =>
                  update.mutate(
                    { businessId: business.id, userId: user.id, changes },
                    { onSuccess: onSaved },
                  )
                }
                onClose={onClose}
              />
            ) : (
              <BusinessPermissionChecklist
                key={user.id}
                groups={groups}
                assignedIds={user.permissions.map((item) => item.id)}
                pending={update.isPending}
                onSave={(permission_ids) =>
                  update.mutate({
                    businessId: business.id,
                    userId: user.id,
                    changes: { permission_ids },
                  })
                }
                onClose={onClose}
              />
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
