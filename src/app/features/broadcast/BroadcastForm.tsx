"use client";

import { Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { BaseConfirmDialog } from "@/component/base/form/BaseConfirmDialog";
import { BaseInputText } from "@/component/base/input/BaseInputText";
import { BaseInputTextarea } from "@/component/base/input/BaseInputTextarea";
import { Button } from "@/component/ui/button";
import {
  BROADCAST_COLUMNS,
  BROADCAST_EMPTY,
} from "@/constants/broadcast/broadcast.constants";
import { SUPERADMIN_ROLE } from "@/constants/layout/layout.constants";
import { useZodForm } from "@/plugins/react-hook-form";
import { useMeQuery } from "@/rest/query/auth/auth.query";
import { useBroadcastMutation } from "@/rest/query/broadcast/broadcast.query";
import type { BroadcastPayload } from "@/types/broadcast.types";
import { broadcastSchema } from "@/validate/broadcast/broadcast.zod";

export function BroadcastForm() {
  const t = useTranslations("broadcast");
  const tCommon = useTranslations("common");
  const tValidation = useTranslations("validation");
  const me = useMeQuery();
  const send = useBroadcastMutation();
  const form = useZodForm(broadcastSchema, { defaultValues: BROADCAST_EMPTY });
  const [payload, setPayload] = useState<BroadcastPayload | null>(null);
  const values = form.watch();
  const errors = form.formState.errors;
  const allowed = me.data?.role === SUPERADMIN_ROLE;

  const submit = form.handleSubmit((data) =>
    setPayload({
      title: {
        uz: data.title_uz,
        ru: data.title_ru,
        uz_cryl: data.title_uz_cryl,
      },
      body: { uz: data.body_uz, ru: data.body_ru, uz_cryl: data.body_uz_cryl },
    }),
  );

  const change = (name: keyof typeof BROADCAST_EMPTY, value: string) =>
    form.setValue(name, value, {
      shouldValidate: form.formState.isSubmitted,
    });

  const error = (name: keyof typeof BROADCAST_EMPTY) =>
    errors[name] ? tValidation("required") : undefined;

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border bg-card">
      <p className="shrink-0 border-b px-3 py-2 text-sm text-muted-foreground">
        {allowed || !me.data ? t("hint") : t("onlySuperadmin")}
      </p>
      <form
        noValidate
        className="flex min-h-0 flex-1 flex-col"
        onSubmit={submit}
      >
        <div className="min-h-0 flex-1 overflow-auto p-3">
          <div className="grid gap-3 lg:grid-cols-3">
            {BROADCAST_COLUMNS.map((column) => (
              <div key={column.title} className="flex min-w-0 flex-col gap-3">
                <BaseInputText
                  id={column.title}
                  label={t(column.titleLabel)}
                  required
                  value={values[column.title]}
                  error={error(column.title)}
                  onChange={(value) => change(column.title, value)}
                />
                <BaseInputTextarea
                  id={column.body}
                  label={t(column.bodyLabel)}
                  required
                  value={values[column.body]}
                  error={error(column.body)}
                  onChange={(value) => change(column.body, value)}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 justify-end border-t p-2">
          <Button type="submit" className="h-10 px-4" disabled={!allowed}>
            <Send />
            {t("send")}
          </Button>
        </div>
      </form>
      <BaseConfirmDialog
        open={payload !== null}
        title={t("send")}
        description={t("confirm")}
        confirmLabel={t("send")}
        cancelLabel={tCommon("cancel")}
        pending={send.isPending}
        onConfirm={() => {
          if (!payload) return;
          send.mutate(payload, {
            onSuccess: () => {
              setPayload(null);
              form.reset(BROADCAST_EMPTY);
            },
          });
        }}
        onClose={() => setPayload(null)}
      />
    </section>
  );
}
