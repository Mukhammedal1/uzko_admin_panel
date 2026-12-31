"use client";

import { format } from "date-fns";
import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { BaseChips } from "@/component/base/chips/BaseChips";
import { BaseListFooter } from "@/component/base/crud/BaseListFooter";
import { BaseConfirmDialog } from "@/component/base/form/BaseConfirmDialog";
import { BaseInputSearch } from "@/component/base/input/BaseInputSearch";
import { BaseSelect } from "@/component/base/select/BaseSelect";
import { BaseTableSaved } from "@/component/base/table/BaseTableSaved";
import { Button } from "@/component/ui/button";
import { Checkbox } from "@/component/ui/checkbox";
import { useDebouncedValue } from "@/composable/useDebouncedValue";
import {
  PRODUCT_PRICE_KEYS,
  PRODUCT_TABS,
  SEARCH_DEBOUNCE_MS,
} from "@/constants/business/business.constants";
import { BUSINESS_PRODUCT_COLUMNS } from "@/constants/columns/columns.constants";
import {
  DATE_FORMAT,
  DEFAULT_LIMIT,
} from "@/constants/common/common.constants";
import { SUPERADMIN_ROLE } from "@/constants/layout/layout.constants";
import {
  useBusinessesQuery,
  useBusinessProductsQuery,
  useHardDeleteProductsMutation,
} from "@/rest/query/business/business.query";
import { useMeQuery } from "@/rest/query/auth/auth.query";
import type { BusinessProduct } from "@/types/business.types";
import { formatPrice, formatQuantity } from "@/utils/quantity";

export function BusinessProductsList() {
  const t = useTranslations("business");
  const tCommon = useTranslations("common");
  const me = useMeQuery();
  const businesses = useBusinessesQuery();
  const [businessId, setBusinessId] = useState("");
  const [tab, setTab] = useState<string>(PRODUCT_TABS[0]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [selected, setSelected] = useState(() => new Set<number>());
  const [confirming, setConfirming] = useState<"selected" | "all" | null>(null);
  const [force, setForce] = useState(false);
  const deleted = tab === "deletedProducts";
  const debouncedSearch = useDebouncedValue(search.trim(), SEARCH_DEBOUNCE_MS);
  const options = [...(businesses.data ?? [])].sort((a, b) => b.id - a.id);
  const business =
    options.find((item) => String(item.id) === businessId) ?? options[0];
  const allowed = me.data?.role === SUPERADMIN_ROLE;
  const products = useBusinessProductsQuery({
    businessId: allowed ? (business?.id ?? 0) : 0,
    page,
    limit,
    search: debouncedSearch,
    deleted,
  });
  const remove = useHardDeleteProductsMutation();
  const rows = products.data?.rows ?? [];
  const pageSelected =
    rows.length > 0 && rows.every((row) => selected.has(row.id));

  const resetSelection = () => {
    setPage(1);
    setSelected(new Set());
    remove.reset();
  };

  const toggle = (ids: number[], checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      ids.forEach((id) => (checked ? next.add(id) : next.delete(id)));
      return next;
    });

  const askDelete = (scope: "selected" | "all") => {
    setForce(false);
    setConfirming(scope);
  };

  const confirmDelete = () =>
    business &&
    remove.mutate(
      {
        businessId: business.id,
        ...(confirming === "all"
          ? { all: true }
          : { product_ids: [...selected] }),
        force,
      },
      {
        onSuccess: () => {
          setConfirming(null);
          setSelected(new Set());
          setPage(1);
        },
      },
    );

  const variantsOf = (row: BusinessProduct) =>
    row.variants.filter((variant) => row.deleted_at || !variant.deleted_at);

  if (me.data && !allowed) {
    return (
      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border bg-card">
        <p className="px-3 py-2 text-sm text-muted-foreground">
          {t("productsOnlySuperadmin")}
        </p>
      </section>
    );
  }

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border bg-card">
      <div className="flex shrink-0 flex-wrap items-end gap-2 border-b p-2">
        <div className="w-full min-w-0 sm:max-w-xs">
          <BaseSelect
            id="business-products-business"
            label={t("company")}
            value={business ? String(business.id) : ""}
            options={options.map((item) => ({
              value: String(item.id),
              label: item.company_name,
            }))}
            triggerClassName="h-10"
            onChange={(value) => {
              setBusinessId(value);
              setSearch("");
              resetSelection();
            }}
          />
        </div>
        <div className="w-full min-w-0 sm:max-w-xs sm:flex-1">
          <BaseInputSearch
            id="business-products-search"
            value={search}
            placeholder={tCommon("search")}
            clearLabel={tCommon("clear")}
            onChange={(value) => {
              setSearch(value);
              resetSelection();
            }}
          />
        </div>
        <BaseChips
          ariaLabel={t("products")}
          value={tab}
          items={PRODUCT_TABS.map((key) => ({ key, label: t(key) }))}
          onChange={(key) => {
            setTab(key);
            resetSelection();
          }}
        />
      </div>
      {deleted ? (
        <div className="animate-expand shrink-0">
          <div className="flex flex-wrap items-center justify-end gap-2 border-b p-2">
            {remove.data ? (
              <p className="mr-auto text-xs text-muted-foreground">
                {t("hardDeleteResult", {
                  deleted: remove.data.deleted,
                  skipped: remove.data.skipped_ids.length,
                })}
              </p>
            ) : null}
            <Button
              type="button"
              variant="outline"
              size="lg"
              disabled={!selected.size}
              onClick={() => askDelete("selected")}
            >
              <Trash2 />
              {t("deleteSelected", { count: selected.size })}
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="lg"
              disabled={!products.data?.total}
              onClick={() => askDelete("all")}
            >
              <Trash2 />
              {t("deleteAll")}
            </Button>
          </div>
        </div>
      ) : null}
      <div className="flex min-h-0 flex-1 flex-col p-1">
        <BaseTableSaved
          storageKey="business-products.columns"
          defaults={BUSINESS_PRODUCT_COLUMNS}
          columnsLabel={tCommon("columns")}
          emptyLabel={tCommon("empty")}
          loading={businesses.isPending || products.isFetching}
          minWidthClassName="min-w-4xl"
          rows={rows}
          getRowKey={(row) => row.id}
          columns={[
            ...(deleted
              ? [
                  {
                    key: "select",
                    toggleable: false,
                    headerClassName: "w-10",
                    header: (
                      <Checkbox
                        aria-label={t("selectPage")}
                        checked={pageSelected}
                        onCheckedChange={(checked) =>
                          toggle(
                            rows.map((row) => row.id),
                            checked,
                          )
                        }
                      />
                    ),
                    cell: (row: BusinessProduct) => (
                      <Checkbox
                        aria-label={row.name ?? String(row.id)}
                        checked={selected.has(row.id)}
                        onCheckedChange={(checked) => toggle([row.id], checked)}
                      />
                    ),
                  },
                ]
              : []),
            {
              key: "name",
              header: t("productName"),
              toggleable: false,
              cell: (row) => (
                <p className="font-medium">
                  {row.name ?? variantsOf(row)[0]?.name ?? "—"}
                </p>
              ),
            },
            {
              key: "variants",
              header: t("variants"),
              cell: (row) =>
                variantsOf(row).map((variant) => (
                  <p key={variant.id} className="text-xs whitespace-nowrap">
                    <span className="text-muted-foreground">
                      {variant.artikul} · {variant.name} ·{" "}
                    </span>
                    <span className="tabular-nums">
                      {formatQuantity(variant.quantity)} {row.unit?.name}
                    </span>
                  </p>
                )),
            },
            ...PRODUCT_PRICE_KEYS.map((key) => ({
              key,
              header: t(key),
              cell: (row: BusinessProduct) =>
                variantsOf(row).map((variant) => (
                  <p
                    key={variant.id}
                    className="text-xs whitespace-nowrap tabular-nums"
                  >
                    {formatPrice(variant[key], variant[`${key}_currency`])}
                  </p>
                )),
            })),
            {
              key: "category",
              header: t("category"),
              cell: (row) => row.category?.name ?? "—",
            },
            {
              key: "date",
              header: t(deleted ? "deletedAt" : "createdAt"),
              cell: (row) =>
                format(new Date(row.deleted_at ?? row.created_at), DATE_FORMAT),
            },
          ]}
        />
      </div>
      <BaseListFooter
        page={page}
        limit={limit}
        total={products.data?.total ?? 0}
        onPageChange={setPage}
        onLimitChange={(value) => {
          setLimit(value);
          setPage(1);
        }}
      />
      <BaseConfirmDialog
        open={confirming !== null}
        title={t("hardDeleteTitle")}
        description={
          confirming === "all"
            ? t("hardDeleteAllText", { name: business?.company_name ?? "" })
            : t("hardDeleteText", { count: selected.size })
        }
        confirmLabel={t("hardDelete")}
        cancelLabel={tCommon("cancel")}
        destructive
        pending={remove.isPending}
        onConfirm={confirmDelete}
        onClose={() => setConfirming(null)}
      >
        <label className="flex cursor-pointer items-start gap-2 text-sm">
          <Checkbox checked={force} onCheckedChange={setForce} />
          <span>{t("forceDelete")}</span>
        </label>
      </BaseConfirmDialog>
    </section>
  );
}
