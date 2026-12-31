import { z } from "zod";

import {
  PASSWORD_MIN_LENGTH,
  PASSWORD_PATTERN,
} from "@/constants/business/business.constants";

export const businessUserSchema = z.object({
  phone_number: z.string().length(9, "validation.phone"),
  password: z
    .string()
    .refine(
      (value) =>
        value === "" ||
        (value.length >= PASSWORD_MIN_LENGTH && PASSWORD_PATTERN.test(value)),
      "validation.password",
    ),
  is_active: z.boolean(),
});
