import { z } from "zod";

import { NUMERIC_MAX_DIGITS } from "@/constants/common/common.constants";

export const businessSchema = z.object({
  company_name: z.string().trim().min(1, "validation.required"),
  address: z.string().trim(),
  max_users: z
    .string()
    .max(NUMERIC_MAX_DIGITS, "validation.positiveInteger")
    .regex(/^[1-9]\d*$/, "validation.positiveInteger"),
  is_active: z.enum(["true", "false"]),
});
