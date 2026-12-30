"use client";

import { useTranslations } from "next-intl";

import { BasePagination } from "@/component/base/pagination/BasePagination";
import { LIMIT_OPTIONS } from "@/constants/common/common.constants";

type BaseListFooterProps = {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
};

export function BaseListFooter({
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
}: BaseListFooterProps) {
  const t = useTranslations("common");

  return (
    <div className="shrink-0 border-t px-2 py-1">
      <BasePagination
        page={page}
        totalPages={Math.max(1, Math.ceil(total / limit))}
        limit={limit}
        total={total}
        totalLabel={t("total")}
        limitOptions={LIMIT_OPTIONS}
        limitLabel={t("limit")}
        previousLabel={t("previous")}
        nextLabel={t("next")}
        pageLabel={t("page")}
        onPageChange={onPageChange}
        onLimitChange={onLimitChange}
      />
    </div>
  );
}
