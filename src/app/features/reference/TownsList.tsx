"use client";

import { useTranslations } from "next-intl";

import { BaseCrudScreen } from "@/component/base/crud/BaseCrudScreen";
import { TOWN_COLUMNS } from "@/constants/columns/columns.constants";
import { regionQuery, townQuery } from "@/rest/query/reference/reference.query";
import { townSchema } from "@/validate/reference/reference.zod";

export function TownsList() {
  const t = useTranslations("common");
  const tReference = useTranslations("reference");
  const list = townQuery.useList();
  const regions = regionQuery.useList();
  const create = townQuery.useCreate();
  const update = townQuery.useUpdate();
  const remove = townQuery.useRemove();

  const regionName = (id: number) =>
    regions.data?.find((region) => region.id === id)?.name ?? "—";

  return (
    <BaseCrudScreen
      storageKey="towns.columns"
      defaults={TOWN_COLUMNS}
      rows={list.data ?? []}
      loading={list.isPending}
      pending={create.isPending || update.isPending || remove.isPending}
      createSchema={townSchema}
      getName={(row) => row.name}
      toValues={(row) => ({
        name: row?.name ?? "",
        region_id: row ? String(row.region_id) : "",
      })}
      onCreate={create.mutateAsync}
      onUpdate={(id, payload) => update.mutateAsync({ id, payload })}
      onRemove={remove.mutateAsync}
      fields={[
        {
          name: "region_id",
          label: tReference("region"),
          type: "select",
          required: true,
          options: (regions.data ?? []).map((region) => ({
            value: String(region.id),
            label: region.name,
          })),
        },
        { name: "name", label: t("name"), required: true },
      ]}
      columns={[
        {
          key: "name",
          header: t("name"),
          toggleable: false,
          cell: (row) => row.name,
        },
        {
          key: "region",
          header: tReference("region"),
          cell: (row) => regionName(row.region_id),
        },
      ]}
    />
  );
}
