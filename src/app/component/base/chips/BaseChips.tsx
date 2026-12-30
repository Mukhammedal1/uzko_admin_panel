"use client";

import { cn } from "@/lib/utils";

type BaseChipItem = {
  key: string;
  label: string;
};

type BaseChipsProps = {
  items: BaseChipItem[];
  value: string;
  ariaLabel: string;
  onChange: (key: string) => void;
};

export function BaseChips({
  items,
  value,
  ariaLabel,
  onChange,
}: BaseChipsProps) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {items.map((item) => {
        const active = item.key === value;

        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            className={cn(
              "h-6 shrink-0 cursor-pointer rounded-full border px-3 text-xs whitespace-nowrap transition-colors duration-150 motion-reduce:transition-none",
              active
                ? "border-primary bg-primary font-semibold text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-muted",
            )}
            onClick={() => onChange(item.key)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
