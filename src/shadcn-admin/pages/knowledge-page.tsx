import { type CrudFilters, type LogicalFilter, useTable } from "@refinedev/core";
import { BookOpenText, Search, Sparkles, WandSparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import { formatDate } from "@/domain/admin/formatters";
import type { KnowledgeRecord, KnowledgeStatus } from "@/domain/admin/types";
import { MetricCard } from "@/shadcn-admin/components/metric-card";
import { getKnowledgeTone } from "@/shadcn-admin/components/status-badges";

function isLogicalFilter(filter: CrudFilters[number]): filter is LogicalFilter {
  return "field" in filter;
}

function getFilterValue(filters: CrudFilters, field: string) {
  const match = filters.find(
    (filter): filter is LogicalFilter => isLogicalFilter(filter) && filter.field === field,
  );

  return match?.value;
}

function buildFilters(query: string, status: "all" | KnowledgeStatus, category: string) {
  const nextFilters: CrudFilters = [];

  if (query.trim()) {
    nextFilters.push({ field: "search", operator: "contains", value: query.trim() });
  }

  if (status !== "all") {
    nextFilters.push({ field: "status", operator: "eq", value: status });
  }

  if (category !== "all") {
    nextFilters.push({ field: "category", operator: "eq", value: category });
  }

  return nextFilters;
}

export function ShadcnKnowledgePage() {
  const { tableQuery, filters, setFilters, currentPage, setCurrentPage, pageSize } = useTable<KnowledgeRecord>({
    resource: "knowledge",
    pagination: { mode: "server", pageSize: 6 },
    sorters: { initial: [{ field: "updatedAt", order: "desc" }] },
    syncWithLocation: true,
  });

  const rows = tableQuery.data?.data ?? [];
  const total = tableQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const query = String(getFilterValue(filters, "search") ?? "");
  const status = (getFilterValue(filters, "status") as "all" | KnowledgeStatus | undefined) ?? "all";
  const category = String(getFilterValue(filters, "category") ?? "all");

  const updateFilters = (nextQuery: string, nextStatus: "all" | KnowledgeStatus, nextCategory: string) => {
    setCurrentPage(1);
    setFilters(buildFilters(nextQuery, nextStatus, nextCategory), "replace");
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader className="gap-4">
            <Badge variant="outline">Knowledge ops</Badge>
            <CardTitle className="text-3xl">Editorial performance and coverage</CardTitle>
            <CardDescription className="max-w-3xl text-base leading-7">
              This view tracks article freshness, coverage by workflow, and how effectively knowledge content supports frontline teams.
            </CardDescription>
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_180px_180px]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  className="h-11 rounded-2xl bg-white pl-9"
                  placeholder="Search title, owner, or linked workflow"
                  value={query}
                  onChange={(event) => updateFilters(event.target.value, status, category)}
                />
              </div>
              <Select value={status} onValueChange={(value) => updateFilters(query, value as "all" | KnowledgeStatus, category)}>
                <SelectTrigger className="h-11 rounded-2xl bg-white">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="review">Review</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
              <Select value={category} onValueChange={(value) => updateFilters(query, status, value)}>
                <SelectTrigger className="h-11 rounded-2xl bg-white">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  <SelectItem value="Onboarding">Onboarding</SelectItem>
                  <SelectItem value="Billing">Billing</SelectItem>
                  <SelectItem value="Platform">Platform</SelectItem>
                  <SelectItem value="Reliability">Reliability</SelectItem>
                  <SelectItem value="Security">Security</SelectItem>
                  <SelectItem value="Commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
        </Card>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
          <MetricCard
            label="Published articles"
            value={`${adminCollectionsSeed.knowledge.filter((article) => article.status === "published").length}`}
            hint="Content already available to frontline teams and customers."
            icon={<BookOpenText className="h-5 w-5" />}
          />
          <MetricCard
            label="Avg helpfulness"
            value={`${Math.round(
              (adminCollectionsSeed.knowledge.reduce((sum, article) => sum + article.helpfulRate, 0) /
                adminCollectionsSeed.knowledge.length) *
                100,
            )}%`}
            hint="Weighted helpfulness across the current content set."
            icon={<Sparkles className="h-5 w-5" />}
          />
          <MetricCard
            label="Review backlog"
            value={`${adminCollectionsSeed.knowledge.filter((article) => article.status === "review").length}`}
            hint="Articles waiting on editorial or policy review."
            icon={<WandSparkles className="h-5 w-5" />}
          />
          <MetricCard
            label="Coverage"
            value={`${new Set(adminCollectionsSeed.knowledge.map((article) => article.linkedAutomation)).size}`}
            hint="Automations currently linked to documented operational guidance."
            icon={<Sparkles className="h-5 w-5" />}
          />
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Knowledge inventory</CardTitle>
          <CardDescription>Content health, usage performance, and automation coverage in one place.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Article</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Helpful</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Automation</TableHead>
                <TableHead className="text-right">Updated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((article) => (
                <TableRow key={article.id}>
                  <TableCell>
                    <div className="font-medium text-slate-950">{article.title}</div>
                    <div className="text-xs text-slate-500">{article.locale}</div>
                  </TableCell>
                  <TableCell>{article.category}</TableCell>
                  <TableCell>
                    <Badge {...getKnowledgeTone(article.status)}>{article.status}</Badge>
                  </TableCell>
                  <TableCell>{article.views.toLocaleString()}</TableCell>
                  <TableCell>{Math.round(article.helpfulRate * 100)}%</TableCell>
                  <TableCell>{article.owner}</TableCell>
                  <TableCell>{article.linkedAutomation}</TableCell>
                  <TableCell className="text-right text-slate-500">{formatDate(article.updatedAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
            <div>
              Page {currentPage} of {totalPages} · {total} total records
            </div>
            <div className="flex gap-2">
              <Badge variant="outline">Deletion locked by ACL</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
