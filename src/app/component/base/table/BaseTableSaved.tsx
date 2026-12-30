"use client";

import { BaseTable } from "@/component/base/table/BaseTable";
import { useColumnVisibility } from "@/composable/useColumnVisibility";
import type { BaseTableSavedProps } from "@/types/common.types";

export function BaseTableSaved<T>({
  storageKey,
  defaults,
  ...props
}: BaseTableSavedProps<T>) {
  const { visibility, setColumn } = useColumnVisibility(storageKey, defaults);

  return (
    <BaseTable
      {...props}
      columnVisibility={visibility}
      onColumnVisibilityChange={setColumn}
    />
  );
}
