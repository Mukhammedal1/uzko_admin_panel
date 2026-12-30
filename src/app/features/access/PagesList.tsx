"use client";

import { useTranslations } from "next-intl";

import { BaseCrudScreen } from "@/component/base/crud/BaseCrudScreen";
import { useAppLocale } from "@/composable/useAppLocale";
import { useNameFields } from "@/composable/useNameFields";
import { PAGE_COLUMNS } from "@/constants/columns/columns.constants";
import { moduleQuery, pageQuery } from "@/rest/query/access/access.query";
import { toNameValues, toValue } from "@/utils/form";
import { getLocalizedName } from "@/utils/name";
import { pageSchema } from "@/validate/access/access.zod";

export function PagesList() {
  const t = useTranslations("common");
  const tAccess = useTranslations("access");
  const locale = useAppLocale();
  const nameFields = useNameFields();
  const list = pageQuery.useList();
  const modules = moduleQuery.useList();
  const create = pageQuery.useCreate();
  const update = pageQuery.useUpdate();
  const remove = pageQuery.useRemove();
  const pages = list.data ?? [];

  const moduleName = (id: number) => {
    const found = modules.data?.find((item) => item.id === id);
    return found ? getLocalizedName(found.name, locale) : "—";
  };
  const pageName = (id: number | null) => {
    const found = pages.find((item) => item.id === id);
    return found ? getLocalizedName(found.name, locale) : "—";
  };

  return (
    <BaseCrudScreen
      storageKey="pages.columns"
      defaults={PAGE_COLUMNS}
      rows={pages}
      loading={list.isPending}
      pending={create.isPending || update.isPending || remove.isPending}
      createSchema={pageSchema}
      getName={(row) => getLocalizedName(row.name, locale)}
      toValues={(row) => ({
        ...toNameValues(row?.name),
        key: row?.key ?? "",
        module_id: toValue(row?.module_id),
        parent_id: toValue(row?.parent_id),
        order: toValue(row?.order),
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
          resets: ["parent_id"],
          options: (modules.data ?? []).map((item) => ({
            value: String(item.id),
            label: getLocalizedName(item.name, locale),
          })),
        },
        {
          name: "parent_id",
          label: tAccess("parent"),
          type: "select",
          options: (values) =>
            pages
              .filter((item) => String(item.module_id) === values.module_id)
              .map((item) => ({
                value: String(item.id),
                label: getLocalizedName(item.name, locale),
              })),
        },
        ...nameFields,
        { name: "order", label: t("order"), type: "number" },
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
          key: "parent",
          header: tAccess("parent"),
          cell: (row) => pageName(row.parent_id),
        },
        { key: "order", header: t("order"), cell: (row) => row.order ?? 0 },
      ]}
    />
  );
}
