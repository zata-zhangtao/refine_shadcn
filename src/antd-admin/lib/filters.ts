import type { CrudFilters, LogicalFilter } from "@refinedev/core";

export function isLogicalFilter(filter: CrudFilters[number]): filter is LogicalFilter {
  return "field" in filter;
}

export function getFilterValue(filters: CrudFilters, field: string) {
  const match = filters.find(
    (filter): filter is LogicalFilter => isLogicalFilter(filter) && filter.field === field,
  );

  return match?.value;
}
