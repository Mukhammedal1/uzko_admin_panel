"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/component/ui/button";
import { Checkbox } from "@/component/ui/checkbox";
import { DialogFooter } from "@/component/ui/dialog";
import { useAppLocale } from "@/composable/useAppLocale";
import type { PermissionGroup } from "@/types/business.types";
import { getLocalizedName } from "@/utils/name";

type BusinessPermissionChecklistProps = {
  groups: PermissionGroup[];
  assignedIds: number[];
  pending: boolean;
  onSave: (ids: number[]) => void;
  onClose: () => void;
};

export function BusinessPermissionChecklist({
  groups,
  assignedIds,
  pending,
  onSave,
  onClose,
}: BusinessPermissionChecklistProps) {
  const t = useTranslations("business");
  const tCommon = useTranslations("common");
  const locale = useAppLocale();
  const available = groups.flatMap((group) =>
    group.pages.flatMap((entry) => entry.permissions.map((item) => item.id)),
  );
  const [selected, setSelected] = useState(
    () => new Set(assignedIds.filter((id) => available.includes(id))),
  );

  const toggle = (ids: number[], checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      ids.forEach((id) => (checked ? next.add(id) : next.delete(id)));
      return next;
    });

  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-auto">
        {groups.map((group) => {
          const ids = group.pages.flatMap((entry) =>
            entry.permissions.map((item) => item.id),
          );

          return (
            <div key={group.module.id} className="shrink-0 rounded-lg border">
              <label className="flex min-h-10 cursor-pointer items-center gap-2 border-b bg-muted/40 px-3 font-medium">
                <Checkbox
                  checked={ids.every((id) => selected.has(id))}
                  onCheckedChange={(checked) => toggle(ids, checked)}
                />
                <span className="min-w-0 truncate">
                  {getLocalizedName(group.module.name, locale)}
                </span>
              </label>
              {group.pages.map((entry) => (
                <div key={entry.page?.id ?? 0} className="px-3 py-1">
                  {entry.page ? (
                    <p className="text-xs text-muted-foreground">
                      {getLocalizedName(entry.page.name, locale)}
                    </p>
                  ) : null}
                  {entry.permissions.map((permission) => (
                    <label
                      key={permission.id}
                      className="flex min-h-9 cursor-pointer items-center gap-2"
                    >
                      <Checkbox
                        checked={selected.has(permission.id)}
                        onCheckedChange={(checked) =>
                          toggle([permission.id], checked)
                        }
                      />
                      <span className="min-w-0">
                        {getLocalizedName(permission.name, locale)}
                      </span>
                    </label>
                  ))}
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <DialogFooter className="shrink-0 items-center">
        <span className="text-xs text-muted-foreground sm:mr-auto">
          {selected.size
            ? t("permissionsSelected", {
                count: selected.size,
                total: available.length,
              })
            : t("permissionsRequired")}
        </span>
        <Button type="button" variant="outline" size="lg" onClick={onClose}>
          {tCommon("cancel")}
        </Button>
        <Button
          type="button"
          size="lg"
          disabled={!selected.size || pending}
          onClick={() => onSave([...selected])}
        >
          {tCommon("save")}
        </Button>
      </DialogFooter>
    </>
  );
}
