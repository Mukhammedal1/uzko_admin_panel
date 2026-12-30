"use client";

import { useTranslations } from "next-intl";

import { BaseCrudScreen } from "@/component/base/crud/BaseCrudScreen";
import { REGION_COLUMNS } from "@/constants/columns/columns.constants";
import { regionQuery } from "@/rest/query/reference/reference.query";
import { regionSchema } from "@/validate/reference/reference.zod";

export function RegionsList() {
  const t = useTranslations("common");
  const list = regionQuery.useList();
  const create = regionQuery.useCreate();
  const update = regionQuery.useUpdate();
  const remove = regionQuery.useRemove();

  return (
    <BaseCrudScreen
      storageKey="regions.columns"
      defaults={REGION_COLUMNS}
      rows={list.data ?? []}
      loading={list.isPending}
      pending={create.isPending || update.isPending || remove.isPending}
      createSchema={regionSchema}
      getName={(row) => row.name}
      toValues={(row) => ({ name: row?.name ?? "" })}
      onCreate={create.mutateAsync}
      onUpdate={(id, payload) => update.mutateAsync({ id, payload })}
      onRemove={remove.mutateAsync}
      fields={[{ name: "name", label: t("name"), required: true }]}
      columns={[
        {
          key: "name",
          header: t("name"),
          toggleable: false,
          cell: (row) => row.name,
        },
      ]}
    />
  );
}
