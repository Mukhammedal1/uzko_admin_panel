import { z } from "zod";

const text = z.string().trim().min(1, "validation.required");
const id = text.transform(Number);
const optionalNumber = z
  .string()
  .trim()
  .transform((value) => (value === "" ? undefined : Number(value)));

const named = {
  name_uz: text,
  name_ru: text,
  name_uz_cryl: text,
  key: z
    .string()
    .trim()
    .min(1, "validation.required")
    .regex(/^[a-zA-Z0-9_.:-]+$/, "validation.key"),
};

type Named = { name_uz: string; name_ru: string; name_uz_cryl: string };

const withName = <T extends Named>({
  name_uz,
  name_ru,
  name_uz_cryl,
  ...rest
}: T) => ({
  ...rest,
  name: { uz: name_uz, ru: name_ru, uz_cryl: name_uz_cryl },
});

export const createModuleSchema = z
  .object({ ...named, order: optionalNumber, icon_file_id: id })
  .transform(withName);

export const updateModuleSchema = z
  .object({ ...named, order: optionalNumber, icon_file_id: optionalNumber })
  .transform(withName);

export const pageSchema = z
  .object({
    ...named,
    module_id: id,
    parent_id: optionalNumber,
    order: optionalNumber,
  })
  .transform(withName);

export const permissionSchema = z
  .object({
    ...named,
    module_id: id,
    page_id: id,
    permission_type: z.enum(["PLATFORM", "BUSINESS"], "validation.required"),
  })
  .transform(withName);
