import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";

import { useVirtualRows } from "@/composable/useVirtualRows";
import { cn } from "@/lib/utils";

const toRows = (children: ReactNode, prefix = ""): ReactElement[] =>
  Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return [];
    const key = `${prefix}${child.key}`;

    return child.type === Fragment
      ? toRows(child.props.children, `${key}/`)
      : [cloneElement(child, { key })];
  });

export function BaseTableBody({
  children,
  className,
  ...props
}: ComponentProps<"tbody">) {
  const rows = toRows(children);
  const { active, ref, indexes, columns, before, after, measure } =
    useVirtualRows(rows.length);

  if (!active) {
    return (
      <tbody {...props} className={className}>
        {children}
      </tbody>
    );
  }

  const spacer = (key: string, height: number) =>
    height > 0 ? (
      <tr key={key} aria-hidden="true">
        <td colSpan={columns} style={{ height, padding: 0, border: 0 }} />
      </tr>
    ) : null;

  return (
    <tbody
      {...props}
      ref={ref}
      className={cn("[&_td]:animate-none [&_tr]:animate-none", className)}
    >
      {spacer("virtual-before", before)}
      {indexes.map((index) =>
        cloneElement(rows[index] as ReactElement<Record<string, unknown>>, {
          ref: measure,
          "data-index": index,
        }),
      )}
      {spacer("virtual-after", after)}
    </tbody>
  );
}
