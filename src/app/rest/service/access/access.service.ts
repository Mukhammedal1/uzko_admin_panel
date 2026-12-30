import {
  createCrudService,
  createPaginatedCrudService,
} from "@/rest/service/crud/crud.service";
import type * as T from "@/types/access.types";

export const moduleService = createCrudService<T.Module, T.ModulePayload>(
  "/modules",
);
export const pageService = createPaginatedCrudService<T.Page, T.PagePayload>(
  "/pages",
);
export const permissionService = createPaginatedCrudService<
  T.Permission,
  T.PermissionPayload
>("/permissions");
