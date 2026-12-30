import { http } from "@/api/intercept";
import { PAGINATION_MAX_LIMIT } from "@/constants/common/common.constants";
import type { Paginated } from "@/types/common.types";

export const createCrudService = <TRow, TPayload>(path: string) => ({
  list: () => http.get<TRow[]>(path),
  create: (payload: TPayload) => http.post<TRow>(path, payload),
  update: ({ id, payload }: { id: number; payload: TPayload }) =>
    http.patch<TRow>(`${path}/${id}`, payload),
  remove: (id: number) => http.delete<unknown>(`${path}/${id}`),
});

export const createPaginatedCrudService = <TRow, TPayload>(path: string) => ({
  ...createCrudService<TRow, TPayload>(path),
  list: async () => {
    const response = await http.get<Paginated<TRow>>(path, {
      params: { page: 1, limit: PAGINATION_MAX_LIMIT },
    });
    return response.rows;
  },
});
