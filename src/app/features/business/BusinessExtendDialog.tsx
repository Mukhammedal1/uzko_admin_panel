"use client";

import { format } from "date-fns";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { BaseInputText } from "@/component/base/input/BaseInputText";
import { Button } from "@/component/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/component/ui/dialog";
import {
  EXTEND_DAY_PRESETS,
  EXTEND_MAX_DAYS,
} from "@/constants/business/business.constants";
import { DATE_FORMAT } from "@/constants/common/common.constants";
import type { Business } from "@/types/business.types";
import { getExtendedEnd } from "@/utils/subscription";

type BusinessExtendDialogProps = {
  business: Business;
  pending: boolean;
  onExtend: (days: number) => void;
  onClose: () => void;
};

export function BusinessExtendDialog({
  business,
  pending,
  onExtend,
  onClose,
}: BusinessExtendDialogProps) {
  const t = useTranslations("business");
  const tCommon = useTranslations("common");
  const [days, setDays] = useState(String(EXTEND_DAY_PRESETS[0]));
  const value = Number(days);
  const valid =
    Number.isInteger(value) && value >= 1 && value <= EXTEND_MAX_DAYS;

  return (
    <Dialog open onOpenChange={(next) => (next ? null : onClose())}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {t("extend")} — {business.company_name}
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
          {EXTEND_DAY_PRESETS.map((preset) => (
            <Button
              key={preset}
              type="button"
              size="lg"
              variant={value === preset ? "default" : "outline"}
              onClick={() => setDays(String(preset))}
            >
              {t("daysOption", { days: preset })}
            </Button>
          ))}
        </div>
        <BaseInputText
          id="extend-days"
          label={t("days")}
          type="number"
          required
          value={days}
          onChange={setDays}
        />
        <div className="flex items-center justify-between gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-sm">
          <span className="text-muted-foreground">{t("newEnd")}</span>
          <span className="font-semibold tabular-nums">
            {valid ? format(getExtendedEnd(business, value), DATE_FORMAT) : "—"}
          </span>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" size="lg" onClick={onClose}>
            {tCommon("cancel")}
          </Button>
          <Button
            type="button"
            size="lg"
            disabled={!valid || pending}
            onClick={() => onExtend(value)}
          >
            {t("extend")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
