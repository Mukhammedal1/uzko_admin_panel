import { cn } from "@/lib/utils";
import type { BaseStatItem } from "@/types/common.types";

type BaseStatsProps = {
  items: BaseStatItem[];
  compact?: boolean;
  className?: string;
};

export function BaseStats({ items, compact, className }: BaseStatsProps) {
  return (
    <dl
      className={cn(
        "grid shrink-0 grid-cols-1 gap-1 border-b p-2 sm:grid-cols-2",
        compact && "p-1.5",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.key}
          className={cn(
            "flex min-w-0 flex-col gap-2 rounded-lg border bg-muted/40 px-4 py-3",
            compact && "gap-0.5 px-3 py-1.5",
            item.accent && "border-primary/30 bg-primary/10 text-primary",
          )}
        >
          <dt
            className={cn(
              "flex min-w-0 items-start justify-between gap-2 text-xs text-muted-foreground",
              item.accent && "text-primary/80",
            )}
          >
            <span
              className="min-w-0 truncate uppercase tracking-wide"
              title={item.label}
            >
              {item.label}
            </span>
            {item.corner ? (
              <span
                className="max-w-1/2 shrink-0 truncate font-medium"
                title={item.corner}
              >
                {item.corner}
              </span>
            ) : null}
          </dt>
          <dd
            className={cn(
              "flex min-w-0 items-center gap-4 overflow-x-auto text-xl font-semibold tabular-nums [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              compact && "text-base",
            )}
          >
            {item.value !== undefined ? (
              item.value
            ) : item.lines.length === 0 ? (
              <span>0</span>
            ) : (
              item.lines.map((line) => (
                <span key={line} className="shrink-0 whitespace-nowrap">
                  {line}
                </span>
              ))
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
