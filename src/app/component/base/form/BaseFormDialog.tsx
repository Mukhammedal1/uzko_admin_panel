"use client";

import { Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import type { FormEvent } from "react";

import { BaseInputText } from "@/component/base/input/BaseInputText";
import { BaseInputTextarea } from "@/component/base/input/BaseInputTextarea";
import { BaseSelect } from "@/component/base/select/BaseSelect";
import { Button } from "@/component/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/component/ui/dialog";
import { Label } from "@/component/ui/label";
import type { FormField, FormValues } from "@/types/crud.types";

type BaseFormDialogProps = {
  open: boolean;
  title: string;
  fields: FormField[];
  values: FormValues;
  errors: Record<string, string | undefined>;
  pending?: boolean;
  onChange: (name: string, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
};

export function BaseFormDialog({
  open,
  title,
  fields,
  values,
  errors,
  pending,
  onChange,
  onSubmit,
  onClose,
}: BaseFormDialogProps) {
  const t = useTranslations("common");

  const renderField = (field: FormField) => {
    const id = `form-${field.name}`;
    const value = values[field.name] ?? "";
    const error = errors[field.name];

    if (field.type === "select") {
      const options =
        typeof field.options === "function"
          ? field.options(values)
          : (field.options ?? []);

      return (
        <div className="flex flex-col gap-1">
          <BaseSelect
            id={id}
            label={field.label}
            required={field.required}
            value={value}
            options={options}
            triggerClassName="h-10"
            onChange={(next) => onChange(field.name, next)}
          />
          {error ? <p className="text-xs text-destructive">{error}</p> : null}
        </div>
      );
    }

    if (field.type === "textarea") {
      return (
        <BaseInputTextarea
          id={id}
          label={field.label}
          required={field.required}
          value={value}
          error={error}
          onChange={(next) => onChange(field.name, next)}
        />
      );
    }

    if (field.type === "file") {
      return (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={id}>
            {field.label}
            {field.required ? (
              <span className="text-destructive">*</span>
            ) : null}
          </Label>
          <label className="flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-dashed px-3 text-sm text-muted-foreground transition-colors duration-150 hover:bg-muted">
            <Upload className="size-4" />
            <span className="truncate">
              {value ? t("fileReady") : t("file")}
            </span>
            <input
              id={id}
              type="file"
              accept="image/svg+xml,image/png"
              className="sr-only"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file || !field.onUpload) return;
                const uploaded = await field.onUpload(file).catch(() => "");
                if (uploaded) onChange(field.name, uploaded);
              }}
            />
          </label>
          {error ? <p className="text-xs text-destructive">{error}</p> : null}
        </div>
      );
    }

    return (
      <BaseInputText
        id={id}
        label={field.label}
        required={field.required}
        type={field.type === "number" ? "number" : "text"}
        value={value}
        error={error}
        onChange={(next) => onChange(field.name, next)}
      />
    );
  };

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? null : onClose())}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form noValidate className="flex flex-col gap-3" onSubmit={onSubmit}>
          {fields.map((field) => (
            <div key={field.name} className="min-w-0">
              {renderField(field)}
            </div>
          ))}
          <DialogFooter>
            <Button type="button" variant="outline" size="lg" onClick={onClose}>
              {t("cancel")}
            </Button>
            <Button type="submit" size="lg" disabled={pending}>
              {t("save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
