import type { Module, Page, Permission } from "@/types/access.types";
import type { PermissionGroup } from "@/types/business.types";

const byOrder = (a?: { order: number | null }, b?: { order: number | null }) =>
  (a?.order ?? 0) - (b?.order ?? 0);

export const groupPermissions = (
  permissions: Permission[],
  modules: Module[],
  pages: Page[],
): PermissionGroup[] =>
  [...modules].sort(byOrder).flatMap((module) => {
    const own = permissions.filter((item) => item.module_id === module.id);
    if (!own.length) return [];

    const pageIds = [...new Set(own.map((item) => item.page_id))];

    return {
      module,
      pages: pageIds
        .map((id) => ({
          page: pages.find((item) => item.id === id) ?? null,
          permissions: own.filter((item) => item.page_id === id),
        }))
        .sort((a, b) => byOrder(a.page ?? undefined, b.page ?? undefined)),
    };
  });
