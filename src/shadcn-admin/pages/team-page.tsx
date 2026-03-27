import { useTable } from "@refinedev/core";
import { Gauge, ShieldUser, TimerReset, Users } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import type { TeamMemberRecord } from "@/domain/admin/types";
import { createTeamHighlights } from "@/domain/admin/metrics";
import { MetricCard } from "@/shadcn-admin/components/metric-card";
import { getTeamTone } from "@/shadcn-admin/components/status-badges";

const highlights = createTeamHighlights(adminCollectionsSeed.team);

export function ShadcnTeamPage() {
  const { tableQuery } = useTable<TeamMemberRecord>({
    resource: "team",
    pagination: { mode: "server", pageSize: 6 },
    sorters: { initial: [{ field: "csat", order: "desc" }] },
    syncWithLocation: true,
  });

  const rows = tableQuery.data?.data ?? [];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label={highlights[0].label} value={highlights[0].value} hint="Current live frontline roster." icon={<Users className="h-5 w-5" />} />
        <MetricCard label={highlights[1].label} value={highlights[1].value} hint="Average customer satisfaction across operators." icon={<ShieldUser className="h-5 w-5" />} />
        <MetricCard label={highlights[2].label} value={highlights[2].value} hint="Average first-response speed for the whole team." icon={<TimerReset className="h-5 w-5" />} />
        <MetricCard label={highlights[3].label} value={highlights[3].value} hint="Current workload saturation versus ideal staffing." icon={<Gauge className="h-5 w-5" />} />
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Roster cards</CardTitle>
            <CardDescription>Quick read on who is covering what and where the pressure is.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {rows.map((member) => (
              <div key={member.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12 border border-slate-200 bg-white">
                    <AvatarFallback className="bg-slate-950 text-white">
                      {member.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-medium text-slate-950">{member.name}</div>
                        <div className="text-sm text-slate-500">
                          {member.role} · {member.queue}
                        </div>
                      </div>
                      <Badge {...getTeamTone(member.status)}>{member.status}</Badge>
                    </div>
                    <div className="mt-4 space-y-2 text-sm text-slate-600">
                      <div className="flex items-center justify-between">
                        <span>Utilization</span>
                        <span>{member.utilization}%</span>
                      </div>
                      <Progress value={member.utilization} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance ledger</CardTitle>
            <CardDescription>Response speed, quality, and queue ownership in a denser view.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Queue</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead>CSAT</TableHead>
                  <TableHead>FRT</TableHead>
                  <TableHead className="text-right">Utilization</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="font-medium text-slate-950">{member.name}</div>
                      <div className="text-xs text-slate-500">{member.role}</div>
                    </TableCell>
                    <TableCell>{member.queue}</TableCell>
                    <TableCell>
                      <Badge {...getTeamTone(member.status)}>{member.status}</Badge>
                    </TableCell>
                    <TableCell>{member.activeConversations}</TableCell>
                    <TableCell>{member.csat}%</TableCell>
                    <TableCell>{member.firstResponseMinutes}m</TableCell>
                    <TableCell className="text-right">{member.utilization}%</TableCell>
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
