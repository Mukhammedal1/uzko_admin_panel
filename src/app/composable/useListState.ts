"use client";

import { useState } from "react";

import { DEFAULT_LIMIT } from "@/constants/common/common.constants";

export function useListState<T>(rows: T[], toText: (row: T) => string) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);

  const query = search.trim().toLowerCase();
  const filtered = query
    ? rows.filter((row) => toText(row).toLowerCase().includes(query))
    : rows;
  const current = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / limit)),
  );

  return {
    search,
    page: current,
    limit,
    total: filtered.length,
    rows: filtered.slice((current - 1) * limit, current * limit),
    setPage,
    setSearch: (value: string) => {
      setSearch(value);
      setPage(1);
    },
    setLimit: (value: number) => {
      setLimit(value);
      setPage(1);
    },
  };
}
