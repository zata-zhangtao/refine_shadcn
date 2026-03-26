import {
  type CrudFilters,
  type CrudSorting,
  type LogicalFilter,
  useTable,
} from "@refinedev/core";
import type { VariantProps } from "class-variance-authority";
import { ArrowUpDown, ChevronLeft, ChevronRight, Search, ShieldBan } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ChatHistoryRecord, ChatStatus, Sentiment } from "@/data/chat-history";
import type { badgeVariants } from "@/components/ui/badge";

const statusTabs: Array<{ label: string; value: "all" | ChatStatus }> = [
  { label: "全部", value: "all" },
  { label: "进行中", value: "active" },
  { label: "升级中", value: "escalated" },
  { label: "已解决", value: "resolved" },
];

function isLogicalFilter(filter: CrudFilters[number]): filter is LogicalFilter {
  return "field" in filter;
}

function getFilterValue(filters: CrudFilters, field: string) {
  const match = filters.find(
    (filter): filter is LogicalFilter => isLogicalFilter(filter) && filter.field === field,
  );

  return match?.value;
}

function buildFilters(searchValue: string, statusValue: "all" | ChatStatus) {
  const nextFilters: CrudFilters = [];

  if (statusValue !== "all") {
    nextFilters.push({
      field: "status",
      operator: "eq",
      value: statusValue,
    });
  }

  if (searchValue.trim()) {
    nextFilters.push({
      field: "lastMessage",
      operator: "contains",
      value: searchValue.trim(),
    });
  }

  return nextFilters;
}

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];

function getStatusBadgeProps(
  status: ChatStatus,
): { variant: BadgeVariant; className?: string } {
  if (status === "active") {
    return {
      variant: "secondary",
      className: "bg-amber-50 text-amber-800 ring-1 ring-amber-200 border-amber-200",
    };
  }

  if (status === "escalated") {
    return {
      variant: "destructive",
      className: "bg-rose-50 text-rose-700 ring-1 ring-rose-200 border-rose-200",
    };
  }

  return {
    variant: "outline",
    className: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 border-emerald-200",
  };
}

function getSentimentBadgeProps(
  sentiment: Sentiment,
): { variant: BadgeVariant; className?: string } {
  if (sentiment === "negative") {
    return {
      variant: "destructive",
      className: "bg-rose-50 text-rose-700 ring-1 ring-rose-200 border-rose-200",
    };
  }

  if (sentiment === "positive") {
    return {
      variant: "outline",
      className: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 border-emerald-200",
    };
  }

  return {
    variant: "outline",
    className: "bg-slate-100 text-slate-700 ring-1 ring-slate-200 border-slate-200",
  };
}

export function ChatHistoryListPage() {
  const {
    tableQuery,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    filters,
    setFilters,
    sorters,
    setSorters,
  } = useTable<ChatHistoryRecord>({
    resource: "chat-history",
    pagination: {
      mode: "server",
      pageSize: 6,
    },
    sorters: {
      initial: [
        {
          field: "updatedAt",
          order: "desc",
        },
      ],
    },
    syncWithLocation: true,
  });

  const rows = tableQuery.data?.data ?? [];
  const total = tableQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const searchValue = String(getFilterValue(filters, "lastMessage") ?? "");
  const statusValue = (getFilterValue(filters, "status") as "all" | ChatStatus | undefined) ?? "all";
  const updatedAtSorter = sorters.find((sorter) => sorter.field === "updatedAt");
  const sortDirection = updatedAtSorter?.order ?? "desc";

  const updateFilterState = (nextSearch: string, nextStatus: "all" | ChatStatus) => {
    setCurrentPage(1);
    setFilters(buildFilters(nextSearch, nextStatus), "replace");
  };

  const toggleUpdatedAtSorter = () => {
    const nextSorters: CrudSorting = [
      {
        field: "updatedAt",
        order: sortDirection === "desc" ? "asc" : "desc",
      },
    ];

    setSorters(nextSorters);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Refine `useTable`
            </div>
            <CardTitle className="text-2xl">对话历史列表</CardTitle>
            <CardDescription className="mt-2 max-w-2xl">
              搜索、分页、排序和 URL 状态同步都来自 Refine。表格视觉和交互细节则是本地组件控制。
            </CardDescription>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <div className="flex items-center gap-2 font-medium">
              <ShieldBan className="h-4 w-4" />
              ACL 示例
            </div>
            <div className="mt-1 text-amber-700">删除动作在 access control provider 中被锁定。</div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={searchValue}
                className="pl-9"
                placeholder="搜索最后一句消息内容"
                onChange={(event) => updateFilterState(event.target.value, statusValue)}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {statusTabs.map((tab) => (
                <Button
                  key={tab.value}
                  type="button"
                  size="sm"
                  variant={statusValue === tab.value ? "default" : "outline"}
                  onClick={() => updateFilterState(searchValue, tab.value)}
                >
                  {tab.label}
                </Button>
              ))}
            </div>

            <Button type="button" variant="secondary" onClick={toggleUpdatedAtSorter}>
              最近更新时间
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="rounded-2xl shadow-none">
              <CardContent className="p-5">
                <div className="text-sm text-slate-500">当前总数</div>
                <div className="mt-2 text-3xl font-semibold text-slate-950">{total}</div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-none">
              <CardContent className="p-5">
                <div className="text-sm text-slate-500">分页大小</div>
                <div className="mt-3 flex gap-2">
                  {[4, 6, 8].map((option) => (
                    <Button
                      key={option}
                      type="button"
                      size="sm"
                      variant={pageSize === option ? "default" : "outline"}
                      onClick={() => {
                        setCurrentPage(1);
                        setPageSize(option);
                      }}
                    >
                      {option} / 页
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-none">
              <CardContent className="p-5">
                <div className="text-sm text-slate-500">排序方向</div>
                <div className="mt-2 text-3xl font-semibold text-slate-950">
                  {sortDirection === "desc" ? "最新优先" : "最旧优先"}
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>聊天记录</CardTitle>
          <CardDescription>
            这里故意保留最常见的中台字段，好让你后续替换成真实接口时不用重做布局。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>用户</TableHead>
                <TableHead>最后消息</TableHead>
                <TableHead>渠道</TableHead>
                <TableHead>情绪</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>负责人</TableHead>
                <TableHead className="text-right">消息数</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell className="py-12 text-center text-slate-500" colSpan={7}>
                    当前筛选条件没有匹配记录，换一个关键词或状态试试。
                  </TableCell>
                </TableRow>
              ) : null}
              {rows.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>
                    <div className="font-medium text-slate-950">{record.user}</div>
                    <div className="mt-1 text-xs text-slate-500">{record.id}</div>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-md text-sm leading-6 text-slate-700">
                      {record.lastMessage}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {record.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>{record.channel}</TableCell>
                  <TableCell>
                    <Badge {...getSentimentBadgeProps(record.sentiment)}>
                      {record.sentiment}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge {...getStatusBadgeProps(record.status)}>{record.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div>{record.owner}</div>
                    <div className="mt-1 text-xs text-slate-500">
                      {new Date(record.updatedAt).toLocaleString("zh-CN", {
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">{record.messageCount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
            <div>
              第 {currentPage} / {totalPages} 页，共 {total} 条记录
              {tableQuery.isFetching ? "，正在刷新..." : ""}
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                <ChevronLeft className="h-4 w-4" />
                上一页
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                下一页
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
