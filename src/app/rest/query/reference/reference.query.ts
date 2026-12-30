"use client";

import { createCrudQuery } from "@/rest/query/crud/crud.query";
import * as service from "@/rest/service/reference/reference.service";

export const unitQuery = createCrudQuery("units", service.unitService);
export const currencyQuery = createCrudQuery(
  "currencies",
  service.currencyService,
);
export const regionQuery = createCrudQuery("regions", service.regionService);
export const townQuery = createCrudQuery("towns", service.townService);
export const agentQuery = createCrudQuery("agents", service.agentService);
