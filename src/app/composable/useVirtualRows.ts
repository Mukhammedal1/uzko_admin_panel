"use client";

import { useVirtualizer } from "@tanstack/react-virtual";
import { useLayoutEffect, useState } from "react";

import {
  TABLE_VIRTUAL_INITIAL_ROWS,
  TABLE_VIRTUAL_OVERSCAN,
  TABLE_VIRTUAL_ROW_HEIGHT,
  TABLE_VIRTUAL_THRESHOLD,
} from "@/constants/common/common.constants";

type VirtualFrame = {
  scroller: HTMLElement;
  offset: number;
  columns: number;
};

const findScroller = (element: HTMLElement) => {
  for (let node = element.parentElement; node; node = node.parentElement) {
    const { overflowY } = window.getComputedStyle(node);
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight
    ) {
      return node;
    }
  }

  return document.scrollingElement as HTMLElement | null;
};

const countColumns = (row: HTMLTableRowElement | undefined) =>
  row ? [...row.cells].reduce((sum, headCell) => sum + headCell.colSpan, 0) : 0;

const lockColumnWidths = (table: HTMLTableElement) => {
  if (window.getComputedStyle(table).tableLayout === "fixed") return;

  const cells = [...(table.tHead?.rows[0]?.cells ?? [])];
  const total = table.offsetWidth;
  if (total === 0) return;

  const widths = cells.map((headCell) => headCell.offsetWidth);
  cells.forEach((headCell, index) => {
    headCell.style.width = `${(widths[index] / total) * 100}%`;
  });
};

export function useVirtualRows(count: number) {
  const active = count > TABLE_VIRTUAL_THRESHOLD;
  const [body, setBody] = useState<HTMLTableSectionElement | null>(null);
  const [frame, setFrame] = useState<VirtualFrame | null>(null);

  useLayoutEffect(() => {
    const table = body?.closest("table");
    if (!active || !body || !table) return;

    const scroller = findScroller(body);
    if (!scroller) return;

    const offset = Math.round(
      body.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top +
        scroller.scrollTop,
    );
    const columns = countColumns(table.tHead?.rows[0]) || 1;

    setFrame((current) =>
      current?.scroller === scroller &&
      current.offset === offset &&
      current.columns === columns
        ? current
        : { scroller, offset, columns },
    );
  });

  const columns = frame?.columns ?? 0;

  useLayoutEffect(() => {
    const table = body?.closest("table");
    if (!active || !table || columns === 0) return;

    lockColumnWidths(table);

    return () => {
      [...(table.tHead?.rows[0]?.cells ?? [])].forEach((headCell) => {
        headCell.style.width = "";
      });
    };
  }, [active, body, columns]);

  const virtualizer = useVirtualizer({
    count,
    enabled: active && frame !== null,
    getScrollElement: () => frame?.scroller ?? null,
    estimateSize: () => TABLE_VIRTUAL_ROW_HEIGHT,
    overscan: TABLE_VIRTUAL_OVERSCAN,
    scrollMargin: frame?.offset ?? 0,
  });

  const items = virtualizer.getVirtualItems();
  const ready = items.length > 0;
  const margin = frame?.offset ?? 0;
  const indexes = ready
    ? items.map((item) => item.index)
    : Array.from(
        { length: Math.min(count, TABLE_VIRTUAL_INITIAL_ROWS) },
        (_, index) => index,
      );

  return {
    active,
    ref: setBody,
    indexes,
    columns: columns || 1,
    before: ready ? items[0].start - margin : 0,
    after: ready
      ? virtualizer.getTotalSize() - (items[items.length - 1].end - margin)
      : (count - indexes.length) * TABLE_VIRTUAL_ROW_HEIGHT,
    measure: virtualizer.measureElement,
  };
}
