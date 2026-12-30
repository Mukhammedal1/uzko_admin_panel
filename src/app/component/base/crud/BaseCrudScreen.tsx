"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { FieldValues } from "react-hook-form";
import type { z } from "zod";

import { BaseButtonDelete } from "@/component/base/button/BaseButtonDelete";
import { BaseButtonEdit } from "@/component/base/button/BaseButtonEdit";
import { BaseListFooter } from "@/component/base/crud/BaseListFooter";
import { BaseConfirmDialog } from "@/component/base/form/BaseConfirmDialog";
import { BaseFormDialog } from "@/component/base/form/BaseFormDialog";
import { BaseInputSearch } from "@/component/base/input/BaseInputSearch";
import { BaseTableSaved } from "@/component/base/table/BaseTableSaved";
import { Button } from "@/component/ui/button";
import { useListState } from "@/composable/useListState";
import { useZodForm } from "@/plugins/react-hook-form";
import type { BaseTableColumn, ColumnVisibility } from "@/types/common.types";
import type { FormField, FormValues } from "@/types/crud.types";

type BaseCrudScreenProps<TRow, TPayload> = {
  storageKey: string;
  defaults: ColumnVisibility;
  columns: BaseTableColumn<TRow>[];
  rows: TRow[];
  loading: boolean;
  fields: FormField[];
  createSchema: z.ZodType<TPayload, FieldValues>;
  updateSchema?: z.ZodType<TPayload, FieldValues>;
  pending: boolean;
  getName: (row: TRow) => string;
  toValues: (row?: TRow) => FormValues;
  onCreate: (payload: TPayload) => Promise<unknown>;
  onUpdate: (id: number, payload: TPayload) => Promise<unknown>;
  onRemove: (id: number) => Promise<unknown>;
};

export function BaseCrudScreen<TRow extends { id: number }, TPayload>({
  storageKey,
  defaults,
  columns,
  rows,
  loading,
  fields,
  createSchema,
  updateSchema,
  pending,
  getName,
  toValues,
  onCreate,
  onUpdate,
  onRemove,
}: BaseCrudScreenProps<TRow, TPayload>) {
  const t = useTranslations("common");
  const tRoot = useTranslations();
  const list = useListState(rows, (row) => JSON.stringify(row));
  const [editing, setEditing] = useState<TRow | null>(null);
  const [open, setOpen] = useState(false);
  const [removing, setRemoving] = useState<TRow | null>(null);
  const schema = editing ? (updateSchema ?? createSchema) : createSchema;
  const form = useZodForm(schema as z.ZodType<FieldValues, FieldValues>);
  const values = (form.watch() ?? {}) as FormValues;

  const openForm = (row: TRow | null) => {
    setEditing(row);
    form.reset(toValues(row ?? undefined));
    setOpen(true);
  };

  const submit = form.handleSubmit(async (data) => {
    const payload = data as TPayload;
    try {
      await (editing ? onUpdate(editing.id, payload) : onCreate(payload));
      setOpen(false);
    } catch {
      return;
    }
  });

  const change = (name: string, value: string) => {
    const options = { shouldValidate: form.formState.isSubmitted };
    form.setValue(name, value, options);
    fields
      .find((field) => field.name === name)
      ?.resets?.forEach((target) => form.setValue(target, ""));
  };

  const errors = Object.fromEntries(
    fields.map((field) => {
      const message = form.formState.errors[field.name]?.message;
      return [
        field.name,
        typeof message === "string"
          ? tRoot(message as "validation.required")
          : undefined,
      ];
    }),
  );

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border bg-card">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b p-2">
        <div className="min-w-0 flex-1 sm:max-w-xs">
          <BaseInputSearch
            id={`${storageKey}-search`}
            value={list.search}
            placeholder={t("search")}
            clearLabel={t("clear")}
            onChange={list.setSearch}
          />
        </div>
        <Button
          type="button"
          className="ml-auto h-10 px-4"
          onClick={() => openForm(null)}
        >
          <Plus />
          {t("add")}
        </Button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col p-1">
        <BaseTableSaved
          storageKey={storageKey}
          defaults={defaults}
          columnsLabel={t("columns")}
          emptyLabel={t("empty")}
          loading={loading}
          rows={list.rows}
          getRowKey={(row) => row.id}
          columns={[
            ...columns,
            {
              key: "actions",
              header: t("actions"),
              toggleable: false,
              headerClassName: "w-28 text-right",
              cellClassName: "text-right",
              cell: (row) => (
                <div className="flex justify-end gap-1">
                  <BaseButtonEdit
                    label={t("edit")}
                    onClick={() => openForm(row)}
                  />
                  <BaseButtonDelete
                    label={t("delete")}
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
      <BaseFormDialog
        open={open}
        title={editing ? t("edit") : t("add")}
        fields={fields}
        values={values}
        errors={errors}
        pending={pending}
        onChange={change}
        onSubmit={submit}
        onClose={() => setOpen(false)}
      />
      <BaseConfirmDialog
        open={removing !== null}
        title={t("deleteTitle")}
        description={t("deleteText", {
          name: removing ? getName(removing) : "",
        })}
        confirmLabel={t("delete")}
        cancelLabel={t("cancel")}
        destructive
        pending={pending}
        onConfirm={() => {
          if (!removing) return;
          onRemove(removing.id)
            .then(() => setRemoving(null))
            .catch(() => undefined);
        }}
        onClose={() => setRemoving(null)}
      />
    </section>
  );
}
