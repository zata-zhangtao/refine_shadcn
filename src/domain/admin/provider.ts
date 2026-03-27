import type {
  CrudFilters,
  CrudOperators,
  CrudSorting,
  DataProvider,
  LogicalFilter,
} from "@refinedev/core";

import { adminCollectionsSeed } from "@/domain/admin/data";
import type { AdminCollections } from "@/domain/admin/types";

type CollectionName = keyof AdminCollections;
type CollectionRecord = AdminCollections[CollectionName][number];
type MutableCollections = {
  [TName in CollectionName]: AdminCollections[TName];
};

function cloneCollections(): MutableCollections {
  return {
    conversations: [...adminCollectionsSeed.conversations],
    customers: [...adminCollectionsSeed.customers],
    knowledge: [...adminCollectionsSeed.knowledge],
    automations: [...adminCollectionsSeed.automations],
    team: [...adminCollectionsSeed.team],
  };
}

function isLogicalFilter(filter: CrudFilters[number]): filter is LogicalFilter {
  return "field" in filter;
}

function getSearchableValue(record: CollectionRecord, field: string) {
  if (field in record) {
    return record[field as keyof CollectionRecord];
  }

  return Object.values(record)
    .flatMap((value) => (Array.isArray(value) ? value : [value]))
    .join(" ");
}

function matchesOperator(recordValue: unknown, operator: CrudOperators, filterValue: unknown) {
  if (operator === "contains") {
    return String(recordValue ?? "")
      .toLowerCase()
      .includes(String(filterValue ?? "").toLowerCase());
  }

  if (operator === "eq") {
    return String(recordValue) === String(filterValue);
  }

  if (operator === "in" && Array.isArray(filterValue)) {
    return filterValue.map(String).includes(String(recordValue));
  }

  if (operator === "gte") {
    return Number(recordValue) >= Number(filterValue);
  }

  if (operator === "lte") {
    return Number(recordValue) <= Number(filterValue);
  }

  return true;
}

function applyFilters(records: CollectionRecord[], filters?: CrudFilters) {
  if (!filters?.length) {
    return records;
  }

  return filters.filter(isLogicalFilter).reduce((current, filter) => {
    const { field, operator, value } = filter;

    return current.filter((record) => matchesOperator(getSearchableValue(record, String(field)), operator, value));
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

  return String(left ?? "").localeCompare(String(right ?? ""), "en", {
    numeric: true,
  });
}

function applySorters(records: CollectionRecord[], sorters?: CrudSorting) {
  if (!sorters?.length) {
    return records;
  }

  return [...records].sort((left, right) => {
    for (const sorter of sorters) {
      const result = compareValues(
        getSearchableValue(left, String(sorter.field)),
        getSearchableValue(right, String(sorter.field)),
      );

      if (result !== 0) {
        return sorter.order === "desc" ? -result : result;
      }
    }

    return 0;
  });
}

function assertCollectionName(resource: string): CollectionName {
  if (
    resource !== "conversations" &&
    resource !== "customers" &&
    resource !== "knowledge" &&
    resource !== "automations" &&
    resource !== "team"
  ) {
    throw new Error(`Unknown resource: ${resource}`);
  }

  return resource;
}

export function createAdminDataProvider(): DataProvider {
  const store = cloneCollections();

  const getCollection = (resource: string) => {
    const collectionName = assertCollectionName(resource);
    return store[collectionName] as CollectionRecord[];
  };

  const setCollection = (resource: string, nextCollection: CollectionRecord[]) => {
    const collectionName = assertCollectionName(resource);
    (store[collectionName] as CollectionRecord[]) = nextCollection;
  };

  return {
    getApiUrl: () => "memory://command-center",

    getList: async ({ resource, pagination, sorters, filters }) => {
      const filteredRecords = applyFilters(getCollection(resource), filters);
      const sortedRecords = applySorters(filteredRecords, sorters);
      const currentPage = pagination?.currentPage ?? 1;
      const pageSize = pagination?.pageSize ?? 10;
      const start = (currentPage - 1) * pageSize;

      return {
        data: sortedRecords.slice(start, start + pageSize),
        total: filteredRecords.length,
      } as any;
    },

    getOne: async ({ resource, id }) => {
      const record = getCollection(resource).find((item) => String(item.id) === String(id));

      if (!record) {
        throw new Error(`Record ${String(id)} not found`);
      }

      return { data: record } as any;
    },

    getMany: async ({ resource, ids }) => {
      const idSet = new Set(ids.map(String));

      return {
        data: getCollection(resource).filter((item) => idSet.has(String(item.id))),
      } as any;
    },

    create: async ({ resource, variables }) => {
      const nextRecord = {
        id: crypto.randomUUID(),
        ...(variables as Record<string, unknown>),
      } as CollectionRecord;

      setCollection(resource, [nextRecord, ...getCollection(resource)]);

      return { data: nextRecord } as any;
    },

    update: async ({ resource, id, variables }) => {
      let updatedRecord: CollectionRecord | undefined;

      const nextCollection = getCollection(resource).map((item) => {
        if (String(item.id) !== String(id)) {
          return item;
        }

        updatedRecord = {
          ...item,
          ...(variables as Record<string, unknown>),
        } as CollectionRecord;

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
      const deletedRecord = currentCollection.find((item) => String(item.id) === String(id));

      if (!deletedRecord) {
        throw new Error(`Record ${String(id)} not found`);
      }

      setCollection(
        resource,
        currentCollection.filter((item) => String(item.id) !== String(id)),
      );

      return { data: deletedRecord } as any;
    },
  };
}
