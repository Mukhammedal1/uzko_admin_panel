"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuthReady } from "@/composable/useAuthReady";
import type { createCrudService } from "@/rest/service/crud/crud.service";

export const createCrudQuery = <TRow, TPayload>(
  key: string,
  service: ReturnType<typeof createCrudService<TRow, TPayload>>,
) => {
  const queryKey = [key] as const;

  return {
    useList() {
      const authReady = useAuthReady();
      return useQuery({ queryKey, queryFn: service.list, enabled: authReady });
    },
    useCreate() {
      const queryClient = useQueryClient();
      return useMutation({
        mutationFn: service.create,
        meta: { toast: "created" },
        onSuccess: () => queryClient.invalidateQueries({ queryKey }),
      });
    },
    useUpdate() {
      const queryClient = useQueryClient();
      return useMutation({
        mutationFn: service.update,
        meta: { toast: "updated" },
        onSuccess: () => queryClient.invalidateQueries({ queryKey }),
      });
    },
    useRemove() {
      const queryClient = useQueryClient();
      return useMutation({
        mutationFn: service.remove,
        meta: { toast: "deleted" },
        onSuccess: () => queryClient.invalidateQueries({ queryKey }),
      });
    },
  };
};
