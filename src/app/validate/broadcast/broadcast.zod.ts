import { z } from "zod";

const text = z.string().trim().min(1, "validation.required");

export const broadcastSchema = z.object({
  title_uz: text,
  title_ru: text,
  title_uz_cryl: text,
  body_uz: text,
  body_ru: text,
  body_uz_cryl: text,
});
