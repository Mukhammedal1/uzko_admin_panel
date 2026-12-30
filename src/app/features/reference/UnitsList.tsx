"use client";

import { useTranslations } from "next-intl";

import { BaseCrudScreen } from "@/component/base/crud/BaseCrudScreen";
import { UNIT_COLUMNS } from "@/constants/columns/columns.constants";
import { unitQuery } from "@/rest/query/reference/reference.query";
import { unitSchema } from "@/validate/reference/reference.zod";

export function UnitsList() {
  const t = useTranslations("common");
  const list = unitQuery.useList();
  const create = unitQuery.useCreate();
  const update = unitQuery.useUpdate();
  const remove = unitQuery.useRemove();

  return (
    <BaseCrudScreen
      storageKey="units.columns"
      defaults={UNIT_COLUMNS}
      rows={list.data ?? []}
      loading={list.isPending}
      pending={create.isPending || update.isPending || remove.isPending}
      createSchema={unitSchema}
      getName={(row) => row.name}
      toValues={(row) => ({ name: row?.name ?? "", key: row?.key ?? "" })}
      onCreate={create.mutateAsync}
      onUpdate={(id, payload) => update.mutateAsync({ id, payload })}
      onRemove={remove.mutateAsync}
      fields={[
        { name: "name", label: t("name"), required: true },
        { name: "key", label: t("key") },
      ]}
      columns={[
        {
          key: "name",
          header: t("name"),
          toggleable: false,
          cell: (row) => row.name,
        },
        { key: "key", header: t("key"), cell: (row) => row.key ?? "—" },
      ]}
    />
  );
}
