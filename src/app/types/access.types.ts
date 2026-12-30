import type { LocalizedName } from "@/types/common.types";

export type PermissionType = "PLATFORM" | "BUSINESS";

export type Module = {
  id: number;
  name: LocalizedName;
  key: string;
  icon_file_id: number | null;
  order: number | null;
  icon?: { id: number; uuid: string; url?: string } | null;
  pages?: Page[];
};

export type Page = {
  id: number;
  name: LocalizedName;
  key: string;
  module_id: number;
  parent_id: number | null;
  order: number | null;
};

export type Permission = {
  id: number;
  name: LocalizedName;
  key: string;
  module_id: number;
  page_id: number | null;
  permission_type: PermissionType;
};

export type ModulePayload = {
  name: LocalizedName;
  key: string;
  icon_file_id?: number;
  order?: number;
};

export type PagePayload = {
  name: LocalizedName;
  key: string;
  module_id: number;
  parent_id?: number;
  order?: number;
};

export type PermissionPayload = {
  name: LocalizedName;
  key: string;
  module_id: number;
  page_id: number;
  permission_type: PermissionType;
};

export type UploadedFile = { id: number; uuid: string };
