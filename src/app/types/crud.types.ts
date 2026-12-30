import type { SelectOption } from "@/types/common.types";

export type FormValues = Record<string, string>;

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "number" | "select" | "textarea" | "file";
  required?: boolean;
  options?: SelectOption[] | ((values: FormValues) => SelectOption[]);
  resets?: string[];
  onUpload?: (file: File) => Promise<string>;
};
