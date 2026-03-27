import { useState } from "react";
import { type CrudFilters, type LogicalFilter, useTable } from "@refinedev/core";
import { CircleAlert, Clock3, MessageSquareDashed, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { adminCollectionsSeed } from "@/domain/admin/data";
import { formatDateTime } from "@/domain/admin/formatters";
import type { ConversationPriority, ConversationRecord, ConversationStatus } from "@/domain/admin/types";
import { MetricCard } from "@/shadcn-admin/components/metric-card";
import {
  getConversationStatusTone,
  getPriorityTone,
  getSentimentTone,
} from "@/shadcn-admin/components/status-badges";

const statusTabs: Array<{ label: string; value: "all" | ConversationStatus }> = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Pending", value: "pending" },
  { label: "Escalated", value: "escalated" },
  { label: "Resolved", value: "resolved" },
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

function buildConversationFilters(query: string, status: "all" | ConversationStatus, priority: "all" | ConversationPriority) {
  const nextFilters: CrudFilters = [];

  if (query.trim()) {
    nextFilters.push({ field: "search", operator: "contains", value: query.trim() });
  }

  if (status !== "all") {
    nextFilters.push({ field: "status", operator: "eq", value: status });
  }

  if (priority !== "all") {
    nextFilters.push({ field: "priority", operator: "eq", value: priority });
  }

  return nextFilters;
}

export function ShadcnConversationsPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const { tableQuery, currentPage, setCurrentPage, pageSize, filters, setFilters } = useTable<ConversationRecord>({
    resource: "conversations",
    pagination: { mode: "server", pageSize: 8 },
    sorters: {
      initial: [{ field: "updatedAt", order: "desc" }],
    },
    syncWithLocation: true,
  });

  const rows = tableQuery.data?.data ?? [];
  const total = tableQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const query = String(getFilterValue(filters, "search") ?? "");
  const status = (getFilterValue(filters, "status") as "all" | ConversationStatus | undefined) ?? "all";
  const priority = (getFilterValue(filters, "priority") as "all" | ConversationPriority | undefined) ?? "all";
  const selectedConversation =
    adminCollectionsSeed.conversations.find((conversation) => conversation.id === selectedConversationId) ?? null;

  const updateFilters = (nextQuery: string, nextStatus: "all" | ConversationStatus, nextPriority: "all" | ConversationPriority) => {
    setCurrentPage(1);
    setFilters(buildConversationFilters(nextQuery, nextStatus, nextPriority), "replace");
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader className="gap-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Badge variant="outline">Queue command</Badge>
                <CardTitle className="mt-4 text-3xl">Conversations control surface</CardTitle>
                <CardDescription className="mt-2 max-w-2xl text-base leading-7">
                  Refine keeps the table state, filters, and pagination coherent. The surrounding workflow shell is intentionally product-specific.
                </CardDescription>
              </div>
              <Button className="rounded-2xl">Escalation policy</Button>
            </div>

            <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_180px]">
              <div className="flex flex-col gap-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    className="h-11 rounded-2xl bg-white pl-9"
                    placeholder="Search company, assignee, or ticket context"
                    value={query}
                    onChange={(event) => updateFilters(event.target.value, status, priority)}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {statusTabs.map((tab) => (
                    <Button
                      key={tab.value}
                      type="button"
                      variant={status === tab.value ? "default" : "outline"}
                      size="sm"
                      className="rounded-xl"
                      onClick={() => updateFilters(query, tab.value, priority)}
                    >
                      {tab.label}
                    </Button>
                  ))}
                </div>
              </div>

              <Select value={priority} onValueChange={(value) => updateFilters(query, status, value as "all" | ConversationPriority)}>
                <SelectTrigger className="h-11 rounded-2xl bg-white">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
          <MetricCard
            label="Escalations"
            value={`${adminCollectionsSeed.conversations.filter((conversation) => conversation.status === "escalated").length}`}
            hint="Threads requiring finance, trust, or engineering attention."
            icon={<CircleAlert className="h-5 w-5" />}
          />
          <MetricCard
            label="Open volume"
            value={`${adminCollectionsSeed.conversations.filter((conversation) => conversation.status !== "resolved").length}`}
            hint="All active and pending work still sitting in queues."
            icon={<MessageSquareDashed className="h-5 w-5" />}
          />
          <MetricCard
            label="Avg FRT"
            value={`${(
              adminCollectionsSeed.conversations.reduce((sum, conversation) => sum + conversation.firstResponseMinutes, 0) /
              adminCollectionsSeed.conversations.length
            ).toFixed(1)}m`}
            hint="Average first response time across the visible operating surface."
            icon={<Clock3 className="h-5 w-5" />}
          />
          <MetricCard
            label="CSAT"
            value={`${Math.round(
              adminCollectionsSeed.conversations.reduce((sum, conversation) => sum + conversation.csat, 0) /
                adminCollectionsSeed.conversations.length,
            )}%`}
            hint="Rolling conversation satisfaction score from the mock domain."
            icon={<CircleAlert className="h-5 w-5" />}
          />
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Queue overview</CardTitle>
          <CardDescription>Click any row to inspect the thread context and operational metadata.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Context</TableHead>
                <TableHead>Queue</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Sentiment</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead className="text-right">Updated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-16 text-center text-slate-500">
                    No conversations match the current filter set.
                  </TableCell>
                </TableRow>
              ) : null}
              {rows.map((conversation) => (
                <TableRow
                  key={conversation.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedConversationId(conversation.id)}
                >
                  <TableCell>
                    <div className="font-medium text-slate-950">{conversation.company}</div>
                    <div className="mt-1 text-xs text-slate-500">{conversation.customerName}</div>
                  </TableCell>
                  <TableCell className="max-w-[340px]">
                    <div className="truncate text-sm leading-6 text-slate-700">{conversation.lastMessage}</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {conversation.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>{conversation.queue}</TableCell>
                  <TableCell>
                    <Badge {...getPriorityTone(conversation.priority)}>{conversation.priority}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge {...getConversationStatusTone(conversation.status)}>{conversation.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge {...getSentimentTone(conversation.sentiment)}>{conversation.sentiment}</Badge>
                  </TableCell>
                  <TableCell>
                    <div>{conversation.assignee}</div>
                    <div className="text-xs text-slate-500">{conversation.region}</div>
                  </TableCell>
                  <TableCell className="text-right text-sm text-slate-500">
                    {formatDateTime(conversation.updatedAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
            <div>
              Page {currentPage} of {totalPages} · {total} total records
              {tableQuery.isFetching ? " · refreshing..." : ""}
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" size="sm" disabled={currentPage <= 1} onClick={() => setCurrentPage(currentPage - 1)}>
                Previous
              </Button>
              <Button type="button" variant="outline" size="sm" disabled={currentPage >= totalPages} onClick={() => setCurrentPage(currentPage + 1)}>
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={Boolean(selectedConversation)} onOpenChange={(open) => (!open ? setSelectedConversationId(null) : null)}>
        <DialogContent className="max-w-3xl rounded-[28px]">
          {selectedConversation ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedConversation.company}</DialogTitle>
                <DialogDescription>
                  Queue context, SLA posture, and customer thread metadata for {selectedConversation.customerName}.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="rounded-2xl shadow-none">
                  <CardContent className="p-5">
                    <div className="text-sm text-slate-500">Priority</div>
                    <div className="mt-2">
                      <Badge {...getPriorityTone(selectedConversation.priority)}>{selectedConversation.priority}</Badge>
                    </div>
                  </CardContent>
                </Card>
                <Card className="rounded-2xl shadow-none">
                  <CardContent className="p-5">
                    <div className="text-sm text-slate-500">First response</div>
                    <div className="mt-2 text-3xl font-semibold text-slate-950">
                      {selectedConversation.firstResponseMinutes}m
                    </div>
                  </CardContent>
                </Card>
                <Card className="rounded-2xl shadow-none">
                  <CardContent className="p-5">
                    <div className="text-sm text-slate-500">CSAT</div>
                    <div className="mt-2 text-3xl font-semibold text-slate-950">
                      {selectedConversation.csat}%
                    </div>
                  </CardContent>
                </Card>
              </div>
              <Card className="rounded-2xl shadow-none">
                <CardHeader>
                  <CardTitle>Latest customer context</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm leading-7 text-slate-600">
                  <p>{selectedConversation.lastMessage}</p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="font-medium text-slate-950">Queue</div>
                      <div>{selectedConversation.queue}</div>
                    </div>
                    <div>
                      <div className="font-medium text-slate-950">Owner</div>
                      <div>{selectedConversation.assignee}</div>
                    </div>
                    <div>
                      <div className="font-medium text-slate-950">Channel</div>
                      <div>{selectedConversation.channel}</div>
                    </div>
                    <div>
                      <div className="font-medium text-slate-950">Messages</div>
                      <div>{selectedConversation.messageCount}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
