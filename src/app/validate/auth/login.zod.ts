import { z } from "zod";

export const loginSchema = z.object({
  phone_number: z.string().length(9, "validation.phone"),
  password: z.string().min(1, "validation.required"),
});
