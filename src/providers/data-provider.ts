import type {
  CrudFilters,
  CrudOperators,
  CrudSorting,
  DataProvider,
  LogicalFilter,
} from "@refinedev/core";

import { chatHistorySeed, type ChatHistoryRecord } from "@/data/chat-history";

let chatHistoryStore = [...chatHistorySeed];

function getCollection(resource: string) {
  if (resource !== "chat-history") {
    throw new Error(`Unknown resource: ${resource}`);
  }

  return chatHistoryStore;
}

function setCollection(resource: string, nextValue: ChatHistoryRecord[]) {
  if (resource !== "chat-history") {
    throw new Error(`Unknown resource: ${resource}`);
  }

  chatHistoryStore = nextValue;
}

function isLogicalFilter(filter: CrudFilters[number]): filter is LogicalFilter {
  return "field" in filter;
}

function matchesOperator(
  recordValue: unknown,
  operator: CrudOperators,
  filterValue: unknown,
  record: ChatHistoryRecord,
) {
  if (operator === "contains") {
    const haystack =
      recordValue == null
        ? `${record.user} ${record.lastMessage} ${record.tags.join(" ")}`
        : String(recordValue);

    return haystack.toLowerCase().includes(String(filterValue).toLowerCase());
  }

  if (operator === "eq") {
    return String(recordValue) === String(filterValue);
  }

  if (operator === "in" && Array.isArray(filterValue)) {
    return filterValue.map(String).includes(String(recordValue));
  }

  return true;
}

function applyFilters(records: ChatHistoryRecord[], filters?: CrudFilters) {
  if (!filters?.length) {
    return records;
  }

  return filters.filter(isLogicalFilter).reduce((current, filter) => {
    const { field, operator, value } = filter;

    return current.filter((record) =>
      matchesOperator(record[field as keyof ChatHistoryRecord], operator, value, record),
    );
  }, records);
}

function compareValues(left: unknown, right: unknown) {
  const leftDate = typeof left === "string" ? Date.parse(left) : Number.NaN;
  const rightDate = typeof right === "string" ? Date.parse(right) : Number.NaN;

  if (!Number.isNaN(leftDate) && !Number.isNaN(rightDate)) {
    return leftDate - rightDate;
  }

  if (typeof left === "number" && typeof right === "number") {
    return left - right;
  }

  return String(left ?? "").localeCompare(String(right ?? ""), "zh-Hans-CN", {
    numeric: true,
  });
}

function applySorters(records: ChatHistoryRecord[], sorters?: CrudSorting) {
  if (!sorters?.length) {
    return records;
  }

  return [...records].sort((left, right) => {
    for (const sorter of sorters) {
      const result = compareValues(
        left[sorter.field as keyof ChatHistoryRecord],
        right[sorter.field as keyof ChatHistoryRecord],
      );

      if (result !== 0) {
        return sorter.order === "desc" ? -result : result;
      }
    }

    return 0;
  });
}

export const dataProvider: DataProvider = {
  getApiUrl: () => "memory://chat-history",

  getList: async ({ resource, pagination, sorters, filters }) => {
    const allRecords = getCollection(resource);
    const filtered = applyFilters(allRecords, filters);
    const sorted = applySorters(filtered, sorters);
    const currentPage = pagination?.currentPage ?? 1;
    const pageSize = pagination?.pageSize ?? 6;
    const start = (currentPage - 1) * pageSize;
    const data = sorted.slice(start, start + pageSize);

    return {
      data,
      total: filtered.length,
    } as any;
  },

  getOne: async ({ resource, id }) => {
    const record = getCollection(resource).find((item) => item.id === String(id));

    if (!record) {
      throw new Error(`Record ${String(id)} not found`);
    }

    return { data: record } as any;
  },

  getMany: async ({ resource, ids }) => {
    const idSet = new Set(ids.map(String));
    return {
      data: getCollection(resource).filter((item) => idSet.has(item.id)),
    } as any;
  },

  create: async ({ resource, variables }) => {
    const payload = (variables ?? {}) as Partial<ChatHistoryRecord>;
    const nextRecord: ChatHistoryRecord = {
      id: crypto.randomUUID(),
      user: String(payload.user ?? "新用户"),
      channel: payload.channel ?? "Web",
      status: payload.status ?? "active",
      sentiment: payload.sentiment ?? "neutral",
      lastMessage: String(payload.lastMessage ?? "待补充"),
      messageCount: Number(payload.messageCount ?? 1),
      owner: String(payload.owner ?? "未分配"),
      updatedAt: new Date().toISOString(),
      tags: Array.isArray(payload.tags) ? payload.tags.map(String) : [],
    };

    setCollection(resource, [nextRecord, ...getCollection(resource)]);

    return { data: nextRecord } as any;
  },

  update: async ({ resource, id, variables }) => {
    const payload = (variables ?? {}) as Partial<ChatHistoryRecord>;
    let updatedRecord: ChatHistoryRecord | undefined;

    const nextCollection = getCollection(resource).map((item) => {
      if (item.id !== String(id)) {
        return item;
      }

      updatedRecord = {
        ...item,
        ...payload,
        updatedAt: new Date().toISOString(),
      };

      return updatedRecord;
    });

    if (!updatedRecord) {
      throw new Error(`Record ${String(id)} not found`);
    }

    setCollection(resource, nextCollection);

    return { data: updatedRecord } as any;
  },

  deleteOne: async ({ resource, id }) => {
    const currentCollection = getCollection(resource);
    const deletedRecord = currentCollection.find((item) => item.id === String(id));

    if (!deletedRecord) {
      throw new Error(`Record ${String(id)} not found`);
    }

    setCollection(
      resource,
      currentCollection.filter((item) => item.id !== String(id)),
    );

    return { data: deletedRecord } as any;
  },
};
