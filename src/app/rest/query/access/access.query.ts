"use client";

import { createCrudQuery } from "@/rest/query/crud/crud.query";
import * as service from "@/rest/service/access/access.service";

export const moduleQuery = createCrudQuery("modules", service.moduleService);
export const pageQuery = createCrudQuery("pages", service.pageService);
export const permissionQuery = createCrudQuery(
  "permissions",
  service.permissionService,
);
