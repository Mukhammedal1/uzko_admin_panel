import { z } from "zod";

const text = z.string().trim().min(1, "validation.required");
const optionalText = z
  .string()
  .trim()
  .transform((value) => value || undefined);

export const unitSchema = z.object({ name: text, key: optionalText });
export const currencySchema = z.object({ name: text, symbol: optionalText });
export const regionSchema = z.object({ name: text });
export const townSchema = z.object({
  name: text,
  region_id: text.transform(Number),
});
export const agentSchema = z.object({ agent_code: text, agent_name: text });
