import { http } from "@/api/intercept";
import type {
  Business,
  BusinessDetail,
  BusinessPayload,
  BusinessProduct,
  BusinessProductsParams,
  BusinessUserPayload,
  HardDeleteProductsPayload,
  HardDeleteProductsResult,
} from "@/types/business.types";
import type { Paginated } from "@/types/common.types";

export const businessService = {
  list: () => http.get<Business[]>("/businesses"),
  detail: (id: number) => http.get<BusinessDetail>(`/admin/businesses/${id}`),
  update: ({ id, payload }: { id: number; payload: BusinessPayload }) =>
    http.patch<Business>(`/businesses/${id}`, payload),
  updateAsSuperadmin: ({
    id,
    payload,
  }: {
    id: number;
    payload: BusinessPayload;
  }) => http.patch<Business>(`/admin/businesses/${id}`, payload),
  updateUser: ({ businessId, userId, changes }: BusinessUserPayload) =>
    http.patch<unknown>(
      `/admin/businesses/${businessId}/users/${userId}`,
      changes,
    ),
  products: ({ businessId, search, ...params }: BusinessProductsParams) =>
    http.get<Paginated<BusinessProduct>>(
      `/admin/businesses/${businessId}/products`,
      { params: { ...params, search: search || undefined } },
    ),
  hardDeleteProducts: ({ businessId, ...payload }: HardDeleteProductsPayload) =>
    http.post<HardDeleteProductsResult>(
      `/admin/businesses/${businessId}/products/hard-delete`,
      payload,
    ),
  remove: (id: number) => http.delete<unknown>(`/businesses/${id}`),
  extend: ({ id, days }: { id: number; days: number }) =>
    http.post<unknown>(`/businesses/${id}/subscription/extend`, { days }),
};
