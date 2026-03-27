import { useTable } from "@refinedev/core";
import { Bot, Clock3, PlayCircle, ShieldAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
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
import type { AutomationRecord } from "@/domain/admin/types";
import { MetricCard } from "@/shadcn-admin/components/metric-card";
import { getAutomationTone } from "@/shadcn-admin/components/status-badges";

export function ShadcnAutomationsPage() {
  const { tableQuery } = useTable<AutomationRecord>({
    resource: "automations",
    pagination: { mode: "server", pageSize: 6 },
    sorters: { initial: [{ field: "savedHours", order: "desc" }] },
    syncWithLocation: true,
  });

  const rows = tableQuery.data?.data ?? [];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Workflow count"
          value={`${adminCollectionsSeed.automations.length}`}
          hint="Active operational automations in the current program."
          icon={<Bot className="h-5 w-5" />}
        />
        <MetricCard
          label="Saved hours"
          value={`${adminCollectionsSeed.automations.reduce((sum, automation) => sum + automation.savedHours, 0)}h`}
          hint="Estimated manual work avoided during the current month."
          icon={<Clock3 className="h-5 w-5" />}
        />
        <MetricCard
          label="Paused flows"
          value={`${adminCollectionsSeed.automations.filter((automation) => automation.status === "paused").length}`}
          hint="Automations waiting on policy or workflow redesign."
          icon={<ShieldAlert className="h-5 w-5" />}
        />
        <MetricCard
          label="Success rate"
          value={`${Math.round(
            (adminCollectionsSeed.automations.reduce((sum, automation) => sum + automation.successRate, 0) /
              adminCollectionsSeed.automations.length) *
              100,
          )}%`}
          hint="Average success probability across all tracked flows."
          icon={<PlayCircle className="h-5 w-5" />}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Workflow cards</CardTitle>
            <CardDescription>Each card shows the owner, linked queue, and savings profile.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {rows.map((automation) => (
              <div key={automation.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-medium text-slate-950">{automation.name}</div>
                    <div className="mt-1 text-sm text-slate-500">{automation.trigger}</div>
                  </div>
                  <Badge {...getAutomationTone(automation.status)}>{automation.status}</Badge>
                </div>
                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Success rate</span>
                    <span>{Math.round(automation.successRate * 100)}%</span>
                  </div>
                  <Progress value={automation.successRate * 100} />
                  <div className="grid gap-2 md:grid-cols-2">
                    <div>Owner: {automation.owner}</div>
                    <div>Queue: {automation.linkedQueue}</div>
                    <div>Monthly runs: {automation.monthlyRuns}</div>
                    <div>Saved hours: {automation.savedHours}h</div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Workflow ledger</CardTitle>
            <CardDescription>A denser view of utilization and reliability.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Runs</TableHead>
                  <TableHead>Hours</TableHead>
                  <TableHead className="text-right">Last run</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((automation) => (
                  <TableRow key={automation.id}>
                    <TableCell>
                      <div className="font-medium text-slate-950">{automation.name}</div>
                      <div className="text-xs text-slate-500">{automation.linkedQueue}</div>
                    </TableCell>
                    <TableCell>
                      <Badge {...getAutomationTone(automation.status)}>{automation.status}</Badge>
                    </TableCell>
                    <TableCell>{automation.owner}</TableCell>
                    <TableCell>{automation.monthlyRuns}</TableCell>
                    <TableCell>{automation.savedHours}h</TableCell>
                    <TableCell className="text-right text-slate-500">{formatDateTime(automation.lastRun)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
