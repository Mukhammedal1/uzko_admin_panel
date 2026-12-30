"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { useState } from "react";

import { Button } from "@/component/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/component/ui/popover";
import { useAppLocale } from "@/composable/useAppLocale";
import { LAYOUT_LANGUAGES } from "@/constants/layout/layout.constants";
import { setLocale } from "@/lib/locale";

export function DefaultLanguageMenu() {
  const t = useTranslations("layout");
  const router = useRouter();
  const locale = useAppLocale();
  const [open, setOpen] = useState(false);
  const current = LAYOUT_LANGUAGES.find((language) => language.code === locale);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="h-9 min-w-12 px-2.5"
            aria-label={t("language")}
          />
        }
      >
        {current?.label}
      </PopoverTrigger>
      <PopoverContent align="end" className="flex w-40 flex-col gap-1 p-1">
        {LAYOUT_LANGUAGES.map((language) => (
          <Button
            key={language.code}
            type="button"
            size="lg"
            variant={locale === language.code ? "default" : "ghost"}
            className="justify-start"
            onClick={() => {
              setOpen(false);
              setLocale(language.code);
              router.replace(router.asPath);
            }}
          >
            {language.title}
          </Button>
        ))}
      </PopoverContent>
    </Popover>
  );
}
