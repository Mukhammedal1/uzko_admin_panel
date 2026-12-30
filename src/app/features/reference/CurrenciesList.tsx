"use client";

import { useTranslations } from "next-intl";

import { BaseCrudScreen } from "@/component/base/crud/BaseCrudScreen";
import { CURRENCY_COLUMNS } from "@/constants/columns/columns.constants";
import { currencyQuery } from "@/rest/query/reference/reference.query";
import { currencySchema } from "@/validate/reference/reference.zod";

export function CurrenciesList() {
  const t = useTranslations("common");
  const tReference = useTranslations("reference");
  const list = currencyQuery.useList();
  const create = currencyQuery.useCreate();
  const update = currencyQuery.useUpdate();
  const remove = currencyQuery.useRemove();

  return (
    <BaseCrudScreen
      storageKey="currencies.columns"
      defaults={CURRENCY_COLUMNS}
      rows={list.data ?? []}
      loading={list.isPending}
      pending={create.isPending || update.isPending || remove.isPending}
      createSchema={currencySchema}
      getName={(row) => row.name}
      toValues={(row) => ({ name: row?.name ?? "", symbol: row?.symbol ?? "" })}
      onCreate={create.mutateAsync}
      onUpdate={(id, payload) => update.mutateAsync({ id, payload })}
      onRemove={remove.mutateAsync}
      fields={[
        { name: "name", label: t("name"), required: true },
        { name: "symbol", label: tReference("symbol") },
      ]}
      columns={[
        {
          key: "name",
          header: t("name"),
          toggleable: false,
          cell: (row) => row.name,
        },
        {
          key: "symbol",
          header: tReference("symbol"),
          cell: (row) => row.symbol ?? "—",
        },
      ]}
    />
  );
}
