import type { z } from "zod";

import type {
  agentSchema,
  currencySchema,
  regionSchema,
  townSchema,
  unitSchema,
} from "@/validate/reference/reference.zod";

export type Unit = { id: number; name: string; key: string | null };
export type Currency = { id: number; name: string; symbol: string | null };
export type Region = { id: number; name: string };
export type Town = { id: number; name: string; region_id: number };
export type Agent = { id: number; agent_code: string; agent_name: string };

export type UnitPayload = z.output<typeof unitSchema>;
export type CurrencyPayload = z.output<typeof currencySchema>;
export type RegionPayload = z.output<typeof regionSchema>;
export type TownPayload = z.output<typeof townSchema>;
export type AgentPayload = z.output<typeof agentSchema>;
