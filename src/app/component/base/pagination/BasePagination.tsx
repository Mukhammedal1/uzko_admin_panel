"use client";

import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Button } from "@/component/ui/button";
import { Input } from "@/component/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/component/ui/popover";
import { PAGINATION_MAX_LIMIT } from "@/constants/common/common.constants";
import { cn } from "@/lib/utils";

type BasePaginationProps = {
  page: number;
  totalPages: number;
  limit: number;
  limitOptions: number[];
  limitLabel: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
  total?: number;
  totalLabel?: string;
  disabled?: boolean;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
};

export function BasePagination({
  page,
  totalPages,
  limit,
  limitOptions,
  limitLabel,
  previousLabel,
  nextLabel,
  pageLabel,
  total,
  totalLabel,
  disabled,
  onPageChange,
  onLimitChange,
}: BasePaginationProps) {
  const [draft, setDraft] = useState(String(page));

  const [prevPage, setPrevPage] = useState(page);

  if (page !== prevPage) {
    setPrevPage(page);
    setDraft(String(page));
  }

  const [limitDraft, setLimitDraft] = useState(String(limit));
  const [prevLimit, setPrevLimit] = useState(limit);
  const [limitOpen, setLimitOpen] = useState(false);

  if (limit !== prevLimit) {
    setPrevLimit(limit);
    setLimitDraft(String(limit));
  }

  const commitLimit = () => {
    const parsed = Number(limitDraft);
    if (!Number.isInteger(parsed) || parsed < 1) {
      setLimitDraft(String(limit));
      return;
    }
    const next = Math.min(parsed, PAGINATION_MAX_LIMIT);
    setLimitDraft(String(next));
    if (next !== limit) onLimitChange(next);
  };

  const selectLimit = (next: number) => {
    setLimitOpen(false);
    setLimitDraft(String(next));
    if (next !== limit) onLimitChange(next);
  };

  const commit = () => {
    const parsed = Number(draft);
    if (!Number.isInteger(parsed)) {
      setDraft(String(page));
      return;
    }
    const next = Math.min(Math.max(parsed, 1), totalPages);
    setDraft(String(next));
    if (next !== page) onPageChange(next);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {total !== undefined ? (
        <span className="min-w-32 text-sm text-muted-foreground tabular-nums">
          {totalLabel}:{" "}
          <span className="font-medium text-foreground">{total}</span>
        </span>
      ) : (
        <span className="hidden w-32 sm:block" aria-hidden="true" />
      )}

      <div className="flex items-center gap-2">
        <Input
          autoComplete="off"
          type="text"
          inputMode="numeric"
          value={draft}
          disabled={disabled}
          aria-label={pageLabel}
          className="h-7 w-14 text-center"
          onChange={(event) => setDraft(event.target.value.replace(/\D/g, ""))}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter") commit();
          }}
        />
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          disabled={disabled || page <= 1}
          aria-label={previousLabel}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft />
        </Button>
        <span className="min-w-12 text-center text-sm tabular-nums">
          {page} / {totalPages}
        </span>
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          disabled={disabled || page >= totalPages}
          aria-label={nextLabel}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight />
        </Button>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">{limitLabel}:</span>
        <Popover open={limitOpen} onOpenChange={setLimitOpen}>
          <div className="relative">
            <Input
              autoComplete="off"
              type="text"
              inputMode="numeric"
              value={limitDraft}
              disabled={disabled}
              aria-label={limitLabel}
              className="h-7 w-20 pr-7 text-center"
              onChange={(event) =>
                setLimitDraft(event.target.value.replace(/\D/g, "").slice(0, 3))
              }
              onBlur={commitLimit}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  commitLimit();
                  setLimitOpen(false);
                }
              }}
            />
            <PopoverTrigger
              disabled={disabled}
              aria-label={limitLabel}
              className="absolute inset-y-0 right-0 flex w-7 cursor-pointer items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed"
            >
              <ChevronDown className="size-4" />
            </PopoverTrigger>
          </div>
          <PopoverContent align="end" side="top" className="w-24 gap-0.5 p-1">
            {limitOptions.map((option) => (
              <button
                key={option}
                type="button"
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between rounded-md border border-transparent px-2.5 py-1.5 text-sm tabular-nums transition-colors hover:bg-accent",
                  option === limit &&
                    "border-primary bg-primary/10 text-primary",
                )}
                onClick={() => selectLimit(option)}
              >
                {option}
              </button>
            ))}
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
