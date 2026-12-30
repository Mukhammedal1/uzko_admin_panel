import { z } from "zod";

export const businessSchema = z.object({
  company_name: z.string().trim().min(1, "validation.required"),
  address: z.string().trim(),
});
