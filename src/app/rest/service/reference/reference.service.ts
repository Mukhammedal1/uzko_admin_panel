import { createCrudService } from "@/rest/service/crud/crud.service";
import type * as T from "@/types/reference.types";

export const unitService = createCrudService<T.Unit, T.UnitPayload>("/units");
export const currencyService = createCrudService<T.Currency, T.CurrencyPayload>(
  "/currency",
);
export const regionService = createCrudService<T.Region, T.RegionPayload>(
  "/regions",
);
export const townService = createCrudService<T.Town, T.TownPayload>("/towns");
export const agentService = createCrudService<T.Agent, T.AgentPayload>(
  "/agents",
);
