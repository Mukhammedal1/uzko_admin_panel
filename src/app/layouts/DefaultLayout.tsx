import type { ReactElement, ReactNode } from "react";

import { DefaultHeader } from "@/layouts/default/DefaultHeader";
import { DefaultRouteGuard } from "@/layouts/default/DefaultRouteGuard";
import { DefaultSidebarContent } from "@/layouts/default/DefaultSidebarContent";

export function DefaultLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh overflow-hidden">
      <aside className="hidden w-60 shrink-0 lg:block">
        <DefaultSidebarContent />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <DefaultHeader />
        <main className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-page px-2 py-[5px]">
          <DefaultRouteGuard>{children}</DefaultRouteGuard>
        </main>
      </div>
    </div>
  );
}

export const getDefaultLayout = (page: ReactElement) => (
  <DefaultLayout>{page}</DefaultLayout>
);
