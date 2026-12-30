import { http } from "@/api/intercept";
import type { BroadcastPayload } from "@/types/broadcast.types";

export const broadcastService = {
  send: (payload: BroadcastPayload) =>
    http.post<unknown>("/notifications/broadcast", payload),
};
