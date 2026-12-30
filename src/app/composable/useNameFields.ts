"use client";

import { useTranslations } from "next-intl";

import type { FormField } from "@/types/crud.types";

export function useNameFields(): FormField[] {
  const t = useTranslations("common");

  return [
    { name: "name_uz", label: t("nameUz"), required: true },
    { name: "name_ru", label: t("nameRu"), required: true },
    { name: "name_uz_cryl", label: t("nameCryl"), required: true },
    { name: "key", label: t("key"), required: true },
  ];
}
