"use client";

import { useMutation } from "@tanstack/react-query";

import { broadcastService } from "@/rest/service/broadcast/broadcast.service";

export function useBroadcastMutation() {
  return useMutation({
    mutationFn: broadcastService.send,
    meta: { toast: "sent" },
  });
}
