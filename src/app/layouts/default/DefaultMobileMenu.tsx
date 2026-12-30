"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/component/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/component/ui/sheet";
import { DefaultSidebarContent } from "@/layouts/default/DefaultSidebarContent";

export function DefaultMobileMenu() {
  const t = useTranslations("layout");
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            className="lg:hidden"
            aria-label={t("menu")}
          />
        }
      >
        <Menu />
      </SheetTrigger>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="gap-0 border-sidebar-border data-[side=left]:w-64"
      >
        <SheetTitle className="sr-only">{t("menu")}</SheetTitle>
        <DefaultSidebarContent onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
