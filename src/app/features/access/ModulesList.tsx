"use client";

import { useTranslations } from "next-intl";

import { BaseCrudScreen } from "@/component/base/crud/BaseCrudScreen";
import { BaseIconMask } from "@/component/base/icon/BaseIconMask";
import { useAppLocale } from "@/composable/useAppLocale";
import { useNameFields } from "@/composable/useNameFields";
import { MODULE_COLUMNS } from "@/constants/columns/columns.constants";
import { moduleQuery } from "@/rest/query/access/access.query";
import { useUploadFileMutation } from "@/rest/query/file/file.query";
import { getFileUrl } from "@/utils/file";
import { toNameValues, toValue } from "@/utils/form";
import { getLocalizedName } from "@/utils/name";
import {
  createModuleSchema,
  updateModuleSchema,
} from "@/validate/access/access.zod";

export function ModulesList() {
  const t = useTranslations("common");
  const tAccess = useTranslations("access");
  const locale = useAppLocale();
  const nameFields = useNameFields();
  const list = moduleQuery.useList();
  const create = moduleQuery.useCreate();
  const update = moduleQuery.useUpdate();
  const remove = moduleQuery.useRemove();
  const upload = useUploadFileMutation();

  return (
    <BaseCrudScreen
      storageKey="modules.columns"
      defaults={MODULE_COLUMNS}
      rows={list.data ?? []}
      loading={list.isPending}
      pending={
        create.isPending ||
        update.isPending ||
        remove.isPending ||
        upload.isPending
      }
      createSchema={createModuleSchema}
      updateSchema={updateModuleSchema}
      getName={(row) => getLocalizedName(row.name, locale)}
      toValues={(row) => ({
        ...toNameValues(row?.name),
        key: row?.key ?? "",
        order: toValue(row?.order),
        icon_file_id: toValue(row?.icon_file_id),
      })}
      onCreate={create.mutateAsync}
      onUpdate={(id, payload) => update.mutateAsync({ id, payload })}
      onRemove={remove.mutateAsync}
      fields={[
        ...nameFields,
        { name: "order", label: t("order"), type: "number" },
        {
          name: "icon_file_id",
          label: tAccess("icon"),
          type: "file",
          required: true,
          onUpload: async (file) => String((await upload.mutateAsync(file)).id),
        },
      ]}
      columns={[
        {
          key: "name",
          header: t("name"),
          toggleable: false,
          cell: (row) => (
            <span className="flex items-center gap-2">
              {row.icon?.uuid ? (
                <BaseIconMask src={getFileUrl(row.icon.uuid)} />
              ) : null}
              {getLocalizedName(row.name, locale)}
            </span>
          ),
        },
        { key: "key", header: t("key"), cell: (row) => row.key },
        { key: "order", header: t("order"), cell: (row) => row.order ?? 0 },
        {
          key: "pages",
          header: tAccess("pagesCount"),
          cell: (row) => row.pages?.length ?? 0,
        },
      ]}
    />
  );
}
