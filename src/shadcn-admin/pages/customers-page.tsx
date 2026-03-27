import { type CrudFilters, type LogicalFilter, useTable } from "@refinedev/core";
import { Activity, BadgeDollarSign, BriefcaseBusiness, Search, Siren } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { formatCompactCurrency, formatDate } from "@/domain/admin/formatters";
import type { CustomerHealth, CustomerRecord, CustomerTier } from "@/domain/admin/types";
import { MetricCard } from "@/shadcn-admin/components/metric-card";
import { getHealthTone } from "@/shadcn-admin/components/status-badges";

function isLogicalFilter(filter: CrudFilters[number]): filter is LogicalFilter {
  return "field" in filter;
}

function getFilterValue(filters: CrudFilters, field: string) {
  const match = filters.find(
    (filter): filter is LogicalFilter => isLogicalFilter(filter) && filter.field === field,
  );

  return match?.value;
}

function buildFilters(query: string, health: "all" | CustomerHealth, tier: "all" | CustomerTier) {
  const nextFilters: CrudFilters = [];

  if (query.trim()) {
    nextFilters.push({ field: "search", operator: "contains", value: query.trim() });
  }
  if (health !== "all") {
    nextFilters.push({ field: "health", operator: "eq", value: health });
  }
  if (tier !== "all") {
    nextFilters.push({ field: "tier", operator: "eq", value: tier });
  }

  return nextFilters;
}

export function ShadcnCustomersPage() {
  const { tableQuery, filters, setFilters, currentPage, setCurrentPage, pageSize } = useTable<CustomerRecord>({
    resource: "customers",
    pagination: { mode: "server", pageSize: 8 },
    sorters: { initial: [{ field: "mrr", order: "desc" }] },
    syncWithLocation: true,
  });

  const rows = tableQuery.data?.data ?? [];
  const total = tableQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const query = String(getFilterValue(filters, "search") ?? "");
  const health = (getFilterValue(filters, "health") as "all" | CustomerHealth | undefined) ?? "all";
  const tier = (getFilterValue(filters, "tier") as "all" | CustomerTier | undefined) ?? "all";
  const riskCustomers = adminCollectionsSeed.customers.filter((customer) => customer.health === "risk");

  const updateFilters = (nextQuery: string, nextHealth: "all" | CustomerHealth, nextTier: "all" | CustomerTier) => {
    setCurrentPage(1);
    setFilters(buildFilters(nextQuery, nextHealth, nextTier), "replace");
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader className="gap-4">
            <Badge variant="outline">Portfolio command</Badge>
            <CardTitle className="text-3xl">Customer portfolio health</CardTitle>
            <CardDescription className="max-w-3xl text-base leading-7">
              This view combines commercial posture, renewal timing, and usage depth so account owners can prioritize renewal risk and expansion opportunity side by side.
            </CardDescription>
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_180px_180px]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  className="h-11 rounded-2xl bg-white pl-9"
                  placeholder="Search customer, owner, or industry"
                  value={query}
                  onChange={(event) => updateFilters(event.target.value, health, tier)}
                />
              </div>
              <Select value={health} onValueChange={(value) => updateFilters(query, value as "all" | CustomerHealth, tier)}>
                <SelectTrigger className="h-11 rounded-2xl bg-white">
                  <SelectValue placeholder="Health" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All health states</SelectItem>
                  <SelectItem value="healthy">Healthy</SelectItem>
                  <SelectItem value="watch">Watch</SelectItem>
                  <SelectItem value="risk">Risk</SelectItem>
                </SelectContent>
              </Select>
              <Select value={tier} onValueChange={(value) => updateFilters(query, health, value as "all" | CustomerTier)}>
                <SelectTrigger className="h-11 rounded-2xl bg-white">
                  <SelectValue placeholder="Tier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All tiers</SelectItem>
                  <SelectItem value="Starter">Starter</SelectItem>
                  <SelectItem value="Growth">Growth</SelectItem>
                  <SelectItem value="Enterprise">Enterprise</SelectItem>
                  <SelectItem value="Strategic">Strategic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
          <MetricCard
            label="Portfolio MRR"
            value={formatCompactCurrency(adminCollectionsSeed.customers.reduce((sum, customer) => sum + customer.mrr, 0))}
            hint="Total managed monthly recurring revenue under this command center."
            icon={<BadgeDollarSign className="h-5 w-5" />}
          />
          <MetricCard
            label="Risk renewals"
            value={`${riskCustomers.length}`}
            hint="Accounts whose next renewal should already be on an intervention track."
            icon={<Siren className="h-5 w-5" />}
          />
          <MetricCard
            label="Usage depth"
            value={`${Math.round(adminCollectionsSeed.customers.reduce((sum, customer) => sum + customer.usagePercent, 0) / adminCollectionsSeed.customers.length)}%`}
            hint="Average product adoption across managed accounts."
            icon={<Activity className="h-5 w-5" />}
          />
          <MetricCard
            label="Expansion stage"
            value={`${adminCollectionsSeed.customers.filter((customer) => customer.onboardingStage === "Expansion").length}`}
            hint="Accounts currently positioned for pricing, seat, or module growth."
            icon={<BriefcaseBusiness className="h-5 w-5" />}
          />
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Renewal attention list</CardTitle>
            <CardDescription>These accounts need targeted intervention before the next renewal window tightens.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {riskCustomers.map((customer) => (
              <div key={customer.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="font-medium text-slate-950">{customer.company}</div>
                    <div className="text-sm text-slate-500">
                      {customer.owner} · {customer.industry}
                    </div>
                  </div>
                  <Badge {...getHealthTone(customer.health)}>{customer.health}</Badge>
                </div>
                <div className="mt-4 grid gap-2 text-sm text-slate-600">
                  <div>Renewal: {formatDate(customer.renewalDate)}</div>
                  <div>MRR: {formatCompactCurrency(customer.mrr)}</div>
                  <div>NRR: {customer.nrr}%</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Managed accounts</CardTitle>
            <CardDescription>Commercial depth, product usage, and support pressure in one table.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead>Health</TableHead>
                  <TableHead>Usage</TableHead>
                  <TableHead>Renewal</TableHead>
                  <TableHead className="text-right">MRR</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <div className="font-medium text-slate-950">{customer.company}</div>
                      <div className="text-xs text-slate-500">{customer.region}</div>
                    </TableCell>
                    <TableCell>{customer.owner}</TableCell>
                    <TableCell>{customer.tier}</TableCell>
                    <TableCell>
                      <Badge {...getHealthTone(customer.health)}>{customer.health}</Badge>
                    </TableCell>
                    <TableCell>{customer.usagePercent}%</TableCell>
                    <TableCell>{formatDate(customer.renewalDate)}</TableCell>
                    <TableCell className="text-right">{formatCompactCurrency(customer.mrr)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
              <div>
                Page {currentPage} of {totalPages} · {total} total records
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
      </section>
    </div>
  );
}
