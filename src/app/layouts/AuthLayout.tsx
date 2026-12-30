import type { ReactElement, ReactNode } from "react";

import { BaseLogo } from "@/component/base/brand/BaseLogo";
import { LAYOUT_BRAND } from "@/constants/layout/layout.constants";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh w-full items-center justify-center bg-page px-4 py-10">
      <section className="flex w-full max-w-sm flex-col gap-6 rounded-xl border bg-card p-6">
        <BaseLogo label={LAYOUT_BRAND} className="h-16 self-center" />
        {children}
      </section>
    </main>
  );
}

export const getAuthLayout = (page: ReactElement) => (
  <AuthLayout>{page}</AuthLayout>
);
