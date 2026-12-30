import { http } from "@/api/intercept";
import type { Business, BusinessPayload } from "@/types/business.types";

export const businessService = {
  list: () => http.get<Business[]>("/businesses"),
  update: ({ id, payload }: { id: number; payload: BusinessPayload }) =>
    http.patch<Business>(`/businesses/${id}`, payload),
  remove: (id: number) => http.delete<unknown>(`/businesses/${id}`),
  extend: ({ id, days }: { id: number; days: number }) =>
    http.post<unknown>(`/businesses/${id}/subscription/extend`, { days }),
};
