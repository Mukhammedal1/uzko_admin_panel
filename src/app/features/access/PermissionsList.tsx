"use client";

import { useTranslations } from "next-intl";

import { BaseCrudScreen } from "@/component/base/crud/BaseCrudScreen";
import { useAppLocale } from "@/composable/useAppLocale";
import { useNameFields } from "@/composable/useNameFields";
import { PERMISSION_TYPES } from "@/constants/access/access.constants";
import { PERMISSION_COLUMNS } from "@/constants/columns/columns.constants";
import {
  moduleQuery,
  pageQuery,
  permissionQuery,
} from "@/rest/query/access/access.query";
import { toNameValues, toValue } from "@/utils/form";
import { getLocalizedName } from "@/utils/name";
import { permissionSchema } from "@/validate/access/access.zod";

export function PermissionsList() {
  const t = useTranslations("common");
  const tAccess = useTranslations("access");
  const locale = useAppLocale();
  const nameFields = useNameFields();
  const list = permissionQuery.useList();
  const modules = moduleQuery.useList();
  const pages = pageQuery.useList();
  const create = permissionQuery.useCreate();
  const update = permissionQuery.useUpdate();
  const remove = permissionQuery.useRemove();

  const moduleName = (id: number) => {
    const found = modules.data?.find((item) => item.id === id);
    return found ? getLocalizedName(found.name, locale) : "—";
  };
  const pageName = (id: number | null) => {
    const found = pages.data?.find((item) => item.id === id);
    return found ? getLocalizedName(found.name, locale) : "—";
  };

  return (
    <BaseCrudScreen
      storageKey="permissions.columns"
      defaults={PERMISSION_COLUMNS}
      rows={list.data ?? []}
      loading={list.isPending}
      pending={create.isPending || update.isPending || remove.isPending}
      createSchema={permissionSchema}
      getName={(row) => getLocalizedName(row.name, locale)}
      toValues={(row) => ({
        ...toNameValues(row?.name),
        key: row?.key ?? "",
        module_id: toValue(row?.module_id),
        page_id: toValue(row?.page_id),
        permission_type: row?.permission_type ?? "BUSINESS",
      })}
      onCreate={create.mutateAsync}
      onUpdate={(id, payload) => update.mutateAsync({ id, payload })}
      onRemove={remove.mutateAsync}
      fields={[
        {
          name: "module_id",
          label: tAccess("module"),
          type: "select",
          required: true,
          resets: ["page_id"],
          options: (modules.data ?? []).map((item) => ({
            value: String(item.id),
            label: getLocalizedName(item.name, locale),
          })),
        },
        {
          name: "page_id",
          label: tAccess("page"),
          type: "select",
          required: true,
          options: (values) =>
            (pages.data ?? [])
              .filter((item) => String(item.module_id) === values.module_id)
              .map((item) => ({
                value: String(item.id),
                label: getLocalizedName(item.name, locale),
              })),
        },
        ...nameFields,
        {
          name: "permission_type",
          label: tAccess("type"),
          type: "select",
          required: true,
          options: PERMISSION_TYPES.map((type) => ({
            value: type,
            label: tAccess(type),
          })),
        },
      ]}
      columns={[
        {
          key: "name",
          header: t("name"),
          toggleable: false,
          cell: (row) => getLocalizedName(row.name, locale),
        },
        { key: "key", header: t("key"), cell: (row) => row.key },
        {
          key: "module",
          header: tAccess("module"),
          cell: (row) => moduleName(row.module_id),
        },
        {
          key: "page",
          header: tAccess("page"),
          cell: (row) => pageName(row.page_id),
        },
        {
          key: "type",
          header: tAccess("type"),
          cell: (row) => tAccess(row.permission_type),
        },
      ]}
    />
  );
}
