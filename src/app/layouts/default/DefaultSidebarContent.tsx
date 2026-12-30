import { BaseLogo } from "@/component/base/brand/BaseLogo";
import { LAYOUT_BRAND } from "@/constants/layout/layout.constants";
import { DefaultSidebarNav } from "@/layouts/default/DefaultSidebarNav";

type DefaultSidebarContentProps = {
  onNavigate?: () => void;
};

export function DefaultSidebarContent({
  onNavigate,
}: DefaultSidebarContentProps) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex shrink-0 justify-center border-b border-sidebar-border py-3">
        <BaseLogo label={LAYOUT_BRAND} className="h-12 brightness-0 invert" />
      </div>
      <DefaultSidebarNav onNavigate={onNavigate} />
    </div>
  );
}
