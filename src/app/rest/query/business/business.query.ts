"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useAuthReady } from "@/composable/useAuthReady";
import { businessService } from "@/rest/service/business/business.service";

export const businessKeys = { list: ["businesses"] as const };

export function useBusinessesQuery() {
  const authReady = useAuthReady();

  return useQuery({
    queryKey: businessKeys.list,
    queryFn: businessService.list,
    enabled: authReady,
  });
}

export function useUpdateBusinessMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: businessService.update,
    meta: { toast: "updated" },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: businessKeys.list }),
  });
}

export function useRemoveBusinessMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: businessService.remove,
    meta: { toast: "deleted" },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: businessKeys.list }),
  });
}

export function useExtendSubscriptionMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: businessService.extend,
    meta: { toast: "extended" },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: businessKeys.list }),
  });
}
