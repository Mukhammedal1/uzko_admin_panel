import type { Key, ReactNode } from "react";

export type SelectOption = { value: string; label: string };

export type MutationToastKind =
  "created" | "updated" | "deleted" | "extended" | "sent";

export type DownloadFile = { blob: Blob; filename: string };

export type LocalizedName = { uz: string; ru: string; uz_cryl: string };

export type Paginated<T> = {
  rows: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type BaseTableColumn<T> = {
  key: string;
  header: ReactNode;
  label?: string;
  toggleable?: boolean;
  cell: (row: T) => ReactNode;
  headerClassName?: string;
  cellClassName?: string;
};

export type BaseTableProps<T> = {
  columns: BaseTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => Key;
  emptyLabel?: string;
  loading?: boolean;
  minWidthClassName?: string;
  className?: string;
  columnVisibility?: Record<string, boolean>;
  columnsLabel?: string;
  columnsMenuAtEnd?: boolean;
  onColumnVisibilityChange?: (key: string, checked: boolean) => void;
};

export type BaseColumnsMenuItem = { key: string; label: string };

export type ColumnVisibility = Record<string, boolean>;

export type BaseStatItem = {
  key: string;
  label: string;
  lines: string[];
  value?: ReactNode;
  accent?: boolean;
  corner?: string;
};

export type BaseTableSavedProps<T> = Omit<
  BaseTableProps<T>,
  "columnVisibility" | "onColumnVisibilityChange" | "className"
> & {
  storageKey: string;
  defaults: ColumnVisibility;
};
