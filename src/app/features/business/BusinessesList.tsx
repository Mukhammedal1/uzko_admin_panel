"use client";

import { format } from "date-fns";
import { CalendarPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { BaseButtonDelete } from "@/component/base/button/BaseButtonDelete";
import { BaseButtonEdit } from "@/component/base/button/BaseButtonEdit";
import { BaseChips } from "@/component/base/chips/BaseChips";
import { BaseListFooter } from "@/component/base/crud/BaseListFooter";
import { BaseConfirmDialog } from "@/component/base/form/BaseConfirmDialog";
import { BaseFormDialog } from "@/component/base/form/BaseFormDialog";
import { BaseInputSearch } from "@/component/base/input/BaseInputSearch";
import { BaseStats } from "@/component/base/stats/BaseStats";
import { BaseTableSaved } from "@/component/base/table/BaseTableSaved";
import { Button } from "@/component/ui/button";
import { useListState } from "@/composable/useListState";
import {
  SUBSCRIPTION_FILTERS,
  SUBSCRIPTION_TONES,
} from "@/constants/business/business.constants";
import { BUSINESS_COLUMNS } from "@/constants/columns/columns.constants";
import { DATE_FORMAT } from "@/constants/common/common.constants";
import { cn } from "@/lib/utils";
import { BusinessExtendDialog } from "@/features/business/BusinessExtendDialog";
import { useZodForm } from "@/plugins/react-hook-form";
import {
  useBusinessesQuery,
  useExtendSubscriptionMutation,
  useRemoveBusinessMutation,
  useUpdateBusinessMutation,
} from "@/rest/query/business/business.query";
import {
  agentQuery,
  regionQuery,
  townQuery,
} from "@/rest/query/reference/reference.query";
import type { Business } from "@/types/business.types";
import {
  getDaysLeft,
  getSubscriptionEnd,
  getSubscriptionStatus,
} from "@/utils/subscription";
import { businessSchema } from "@/validate/business/business.zod";

export function BusinessesList() {
  const t = useTranslations("business");
  const tCommon = useTranslations("common");
  const tValidation = useTranslations("validation");
  const businesses = useBusinessesQuery();
  const agents = agentQuery.useList();
  const regions = regionQuery.useList();
  const towns = townQuery.useList();
  const update = useUpdateBusinessMutation();
  const remove = useRemoveBusinessMutation();
  const extend = useExtendSubscriptionMutation();
  const form = useZodForm(businessSchema);

  const [filter, setFilter] = useState<string>("ALL");
  const [editing, setEditing] = useState<Business | null>(null);
  const [removing, setRemoving] = useState<Business | null>(null);
  const [extending, setExtending] = useState<Business | null>(null);

  const all = [...(businesses.data ?? [])].sort((a, b) => b.id - a.id);
  const count = (status: string) =>
    all.filter((item) => getSubscriptionStatus(item) === status).length;
  const agentName = (id: number | null) =>
    agents.data?.find((item) => item.id === id)?.agent_name ?? "—";
  const location = (row: Business) =>
    [
      regions.data?.find((item) => item.id === row.region_id)?.name,
      towns.data?.find((item) => item.id === row.town_id)?.name,
    ]
      .filter(Boolean)
      .join(", ") || "—";

  const list = useListState(
    filter === "ALL"
      ? all
      : all.filter((item) => getSubscriptionStatus(item) === filter),
    (row) =>
      `${row.company_name} ${row.address ?? ""} ${agentName(row.agent_id)}`,
  );

  const submit = form.handleSubmit((payload) => {
    if (!editing) return;
    update.mutate(
      { id: editing.id, payload },
      { onSuccess: () => setEditing(null) },
    );
  });

  const nameError = form.formState.errors.company_name?.message;

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border bg-card">
      <div className="shrink-0 [&>dl]:grid-cols-2 [&>dl]:lg:grid-cols-4">
        <BaseStats
          compact
          items={SUBSCRIPTION_FILTERS.map((status) => ({
            key: status,
            label: t(status),
            lines: [],
            value: status === "ALL" ? all.length : count(status),
            accent: status === filter,
          }))}
        />
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b p-2">
        <div className="w-full min-w-0 sm:max-w-xs sm:flex-1">
          <BaseInputSearch
            id="businesses-search"
            value={list.search}
            placeholder={tCommon("search")}
            clearLabel={tCommon("clear")}
            onChange={list.setSearch}
          />
        </div>
        <BaseChips
          ariaLabel={t("filter")}
          value={filter}
          items={SUBSCRIPTION_FILTERS.map((status) => ({
            key: status,
            label: t(status),
          }))}
          onChange={(key) => {
            setFilter(key);
            list.setPage(1);
          }}
        />
      </div>
      <div className="flex min-h-0 flex-1 flex-col p-1">
        <BaseTableSaved
          storageKey="businesses.columns"
          defaults={BUSINESS_COLUMNS}
          columnsLabel={tCommon("columns")}
          emptyLabel={tCommon("empty")}
          loading={businesses.isPending}
          minWidthClassName="min-w-4xl"
          rows={list.rows}
          getRowKey={(row) => row.id}
          columns={[
            {
              key: "company",
              header: t("company"),
              toggleable: false,
              cell: (row) => (
                <div className="min-w-0">
                  <p className="truncate font-medium">{row.company_name}</p>
                  {row.address ? (
                    <p className="truncate text-xs text-muted-foreground">
                      {row.address}
                    </p>
                  ) : null}
                </div>
              ),
            },
            {
              key: "agent",
              header: t("agent"),
              cell: (row) => agentName(row.agent_id),
            },
            { key: "location", header: t("location"), cell: location },
            {
              key: "users",
              header: t("users"),
              cell: (row) => (
                <span className="tabular-nums">
                  {row.users_count ?? "—"} / {row.max_users}
                </span>
              ),
            },
            {
              key: "status",
              header: t("status"),
              cell: (row) => {
                const status = getSubscriptionStatus(row);
                return (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap",
                      SUBSCRIPTION_TONES[status],
                    )}
                  >
                    {t(status)}
                  </span>
                );
              },
            },
            {
              key: "endsAt",
              header: t("endsAt"),
              cell: (row) => {
                const end = getSubscriptionEnd(row);
                if (!end) return "—";
                return (
                  <div className="whitespace-nowrap tabular-nums">
                    <p>{format(end, DATE_FORMAT)}</p>
                    <p className="text-xs text-muted-foreground">
                      {t("daysLeft", { days: getDaysLeft(end) })}
                    </p>
                  </div>
                );
              },
            },
            {
              key: "actions",
              header: tCommon("actions"),
              toggleable: false,
              headerClassName: "w-36 text-right",
              cell: (row) => (
                <div className="flex justify-end gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label={t("extend")}
                    title={t("extend")}
                    onClick={() => setExtending(row)}
                  >
                    <CalendarPlus />
                  </Button>
                  <BaseButtonEdit
                    label={tCommon("edit")}
                    onClick={() => {
                      form.reset({
                        company_name: row.company_name,
                        address: row.address ?? "",
                      });
                      setEditing(row);
                    }}
                  />
                  <BaseButtonDelete
                    label={tCommon("delete")}
                    onClick={() => setRemoving(row)}
                  />
                </div>
              ),
            },
          ]}
        />
      </div>
      <BaseListFooter
        page={list.page}
        limit={list.limit}
        total={list.total}
        onPageChange={list.setPage}
        onLimitChange={list.setLimit}
      />
      {extending ? (
        <BusinessExtendDialog
          business={extending}
          pending={extend.isPending}
          onClose={() => setExtending(null)}
          onExtend={(days) =>
            extend.mutate(
              { id: extending.id, days },
              { onSuccess: () => setExtending(null) },
            )
          }
        />
      ) : null}
      <BaseFormDialog
        open={editing !== null}
        title={tCommon("edit")}
        values={{
          company_name: form.watch("company_name") ?? "",
          address: form.watch("address") ?? "",
        }}
        errors={{
          company_name: nameError ? tValidation("required") : undefined,
        }}
        fields={[
          { name: "company_name", label: t("company"), required: true },
          { name: "address", label: t("address") },
        ]}
        pending={update.isPending}
        onChange={(name, value) =>
          form.setValue(name as "company_name" | "address", value, {
            shouldValidate: form.formState.isSubmitted,
          })
        }
        onSubmit={submit}
        onClose={() => setEditing(null)}
      />
      <BaseConfirmDialog
        open={removing !== null}
        title={tCommon("deleteTitle")}
        description={tCommon("deleteText", {
          name: removing?.company_name ?? "",
        })}
        confirmLabel={tCommon("delete")}
        cancelLabel={tCommon("cancel")}
        destructive
        pending={remove.isPending}
        onConfirm={() => {
          if (!removing) return;
          remove.mutate(removing.id, { onSuccess: () => setRemoving(null) });
        }}
        onClose={() => setRemoving(null)}
      />
    </section>
  );
}
