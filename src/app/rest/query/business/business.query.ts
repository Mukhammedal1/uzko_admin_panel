"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { useAuthReady } from "@/composable/useAuthReady";
import { businessService } from "@/rest/service/business/business.service";
import type { BusinessProductsParams } from "@/types/business.types";

export const businessKeys = {
  list: ["businesses"] as const,
  detail: (id: number) => ["businesses", id] as const,
  products: (id: number) => ["business-products", id] as const,
};

export function useBusinessesQuery() {
  const authReady = useAuthReady();

  return useQuery({
    queryKey: businessKeys.list,
    queryFn: businessService.list,
    enabled: authReady,
  });
}

export function useUpdateBusinessMutation(superadmin: boolean) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: superadmin
      ? businessService.updateAsSuperadmin
      : businessService.update,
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

export function useBusinessDetailQuery(id: number) {
  const authReady = useAuthReady();

  return useQuery({
    queryKey: businessKeys.detail(id),
    queryFn: () => businessService.detail(id),
    enabled: authReady,
  });
}

export function useUpdateBusinessUserMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: businessService.updateUser,
    meta: { toast: "updated" },
    onSuccess: (_, { businessId }) =>
      queryClient.invalidateQueries({
        queryKey: businessKeys.detail(businessId),
      }),
  });
}

export function useBusinessProductsQuery(params: BusinessProductsParams) {
  const authReady = useAuthReady();

  return useQuery({
    queryKey: [...businessKeys.products(params.businessId), params],
    queryFn: () => businessService.products(params),
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[1] === params.businessId
        ? keepPreviousData(previous)
        : undefined,
    enabled: authReady && params.businessId > 0,
  });
}

export function useHardDeleteProductsMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: businessService.hardDeleteProducts,
    onSuccess: (_, { businessId }) =>
      queryClient.invalidateQueries({
        queryKey: businessKeys.products(businessId),
      }),
  });
}
