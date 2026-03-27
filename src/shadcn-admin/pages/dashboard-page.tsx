import { AlertTriangle, Bot, BriefcaseBusiness, ChartNoAxesCombined, ShieldCheck, Users } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { adminCollectionsSeed } from "@/domain/admin/data";
import { formatCompactCurrency, formatDate } from "@/domain/admin/formatters";
import { createCustomerSegments, createDashboardMetrics } from "@/domain/admin/metrics";
import { MetricCard } from "@/shadcn-admin/components/metric-card";
import { getHealthTone, getTeamTone } from "@/shadcn-admin/components/status-badges";

const metrics = createDashboardMetrics(adminCollectionsSeed);
const customerSegments = createCustomerSegments(adminCollectionsSeed.customers);
const pieColors = ["#0f172a", "#0ea5e9", "#f59e0b"];

export function ShadcnDashboardPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden border-none bg-slate-950 text-white shadow-[0_40px_120px_-72px_rgba(15,23,42,0.72)]">
          <CardHeader className="relative gap-4 p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.34),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.22),transparent_26%)]" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Badge className="border-white/10 bg-white/10 text-white" variant="outline">
                  Executive Pulse
                </Badge>
                <CardTitle className="mt-4 text-4xl text-white">
                  Revenue is expanding, but renewal risk is clustering in high-touch accounts.
                </CardTitle>
                <CardDescription className="mt-4 max-w-xl text-base leading-7 text-slate-300">
                  Strategic accounts are still growing, yet the escalation queue and billing anomalies are concentrated around the same renewal cohort.
                </CardDescription>
              </div>
              <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200 md:grid-cols-2">
                <div>
                  <div className="text-slate-400">Expansion MRR</div>
                  <div className="mt-2 text-2xl font-semibold text-white">$74k</div>
                </div>
                <div>
                  <div className="text-slate-400">Automation saved</div>
                  <div className="mt-2 text-2xl font-semibold text-white">451h</div>
                </div>
                <div>
                  <div className="text-slate-400">At-risk renewals</div>
                  <div className="mt-2 text-2xl font-semibold text-white">
                    {metrics.atRiskCustomers.length}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Team online</div>
                  <div className="mt-2 text-2xl font-semibold text-white">
                    {adminCollectionsSeed.team.filter((member) => member.status === "online").length}/
                    {adminCollectionsSeed.team.length}
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
          <MetricCard
            label="Managed MRR"
            value={formatCompactCurrency(adminCollectionsSeed.customers.reduce((sum, customer) => sum + customer.mrr, 0))}
            hint="This combines all active managed accounts in the command center."
            icon={<BriefcaseBusiness className="h-5 w-5" />}
            badge="Commercial"
          />
          <MetricCard
            label="Escalations live"
            value={`${adminCollectionsSeed.conversations.filter((conversation) => conversation.status === "escalated").length}`}
            hint="Threads currently routed to engineering, billing, or trust specialists."
            icon={<AlertTriangle className="h-5 w-5" />}
            badge="Support"
          />
          <MetricCard
            label="Automation ROI"
            value={`${adminCollectionsSeed.automations.reduce((sum, automation) => sum + automation.savedHours, 0)}h`}
            hint="Estimated hours saved this month by operational playbooks and watchers."
            icon={<Bot className="h-5 w-5" />}
            badge="Workflow"
          />
          <MetricCard
            label="Team CSAT"
            value={`${Math.round(adminCollectionsSeed.team.reduce((sum, member) => sum + member.csat, 0) / adminCollectionsSeed.team.length)}%`}
            hint="Weighted frontline satisfaction across customer-facing operators."
            icon={<Users className="h-5 w-5" />}
            badge="People"
          />
        </div>
      </section>

      <Tabs defaultValue="revenue" className="space-y-4">
        <TabsList className="rounded-2xl bg-white p-1 shadow-sm">
          <TabsTrigger value="revenue">Revenue & Renewals</TabsTrigger>
          <TabsTrigger value="queues">Queues & Coverage</TabsTrigger>
          <TabsTrigger value="alerts">Alerts & Action</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="space-y-4">
          <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ChartNoAxesCombined className="h-5 w-5 text-slate-500" />
                  Expansion vs renewals trend
                </CardTitle>
                <CardDescription>Six-month view across commercial momentum and churn pressure.</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={metrics.revenueTrend}>
                    <defs>
                      <linearGradient id="expansionGradient" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.34} />
                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="expansionMrr"
                      stroke="#0ea5e9"
                      fill="url(#expansionGradient)"
                      strokeWidth={2}
                    />
                    <Area type="monotone" dataKey="renewals" stroke="#0f172a" fillOpacity={0} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer health mix</CardTitle>
                <CardDescription>Portfolio segments that need different playbooks.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:items-center">
                <div className="mx-auto h-[220px] w-full max-w-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={customerSegments} dataKey="value" nameKey="label" innerRadius={52} outerRadius={80}>
                        {customerSegments.map((segment, index) => (
                          <Cell key={segment.label} fill={pieColors[index % pieColors.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-4">
                  {metrics.atRiskCustomers.map((customer) => (
                    <div key={customer.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="font-medium text-slate-950">{customer.company}</div>
                          <div className="text-sm text-slate-500">{customer.owner}</div>
                        </div>
                        <Badge {...getHealthTone(customer.health)}>{customer.health}</Badge>
                      </div>
                      <div className="mt-3 grid gap-2 text-sm text-slate-600">
                        <div>Renewal: {formatDate(customer.renewalDate)}</div>
                        <div>MRR: {formatCompactCurrency(customer.mrr)}</div>
                        <div>Open conversations: {customer.openConversations}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        </TabsContent>

        <TabsContent value="queues" className="space-y-4">
          <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
            <Card>
              <CardHeader>
                <CardTitle>Queue load</CardTitle>
                <CardDescription>Active vs escalated volume by operating lane.</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metrics.queueLoad}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="queue" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip />
                    <Bar dataKey="active" fill="#0f172a" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="escalated" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top operators</CardTitle>
                <CardDescription>Leading response quality across the active roster.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {metrics.topOperators.map((member) => (
                  <div key={member.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-medium text-slate-950">{member.name}</div>
                        <div className="text-sm text-slate-500">{member.role}</div>
                      </div>
                      <Badge {...getTeamTone(member.status)}>{member.status}</Badge>
                    </div>
                    <div className="mt-4 space-y-2 text-sm text-slate-600">
                      <div className="flex items-center justify-between">
                        <span>Utilization</span>
                        <span>{member.utilization}%</span>
                      </div>
                      <Progress value={member.utilization} />
                      <div className="flex items-center justify-between">
                        <span>CSAT</span>
                        <span>{member.csat}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
            <Card>
              <CardHeader>
                <CardTitle>Critical attention points</CardTitle>
                <CardDescription>Alerts worth pulling into an executive standup.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {metrics.alerts.map((alert) => (
                  <div key={alert.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-medium text-slate-950">{alert.title}</div>
                      <Badge
                        variant={alert.severity === "critical" ? "destructive" : "outline"}
                        className={
                          alert.severity === "warning"
                            ? "border-amber-200 bg-amber-50 text-amber-700"
                            : alert.severity === "info"
                              ? "border-sky-200 bg-sky-50 text-sky-700"
                              : undefined
                        }
                      >
                        {alert.severity}
                      </Badge>
                    </div>
                    <div className="mt-2 text-sm leading-6 text-slate-500">{alert.description}</div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Activity stream</CardTitle>
                <CardDescription>What changed most recently across the operating surface.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {metrics.activity.map((activity) => (
                  <div key={activity.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-medium text-slate-950">{activity.title}</div>
                      <Badge
                        variant={activity.tone === "critical" ? "destructive" : "outline"}
                        className={
                          activity.tone === "positive"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : activity.tone === "warning"
                              ? "border-amber-200 bg-amber-50 text-amber-700"
                              : undefined
                        }
                      >
                        {activity.time}
                      </Badge>
                    </div>
                    <div className="mt-2 text-sm leading-6 text-slate-500">{activity.detail}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </TabsContent>
      </Tabs>

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Why this layout matters</CardTitle>
            <CardDescription>The visual choices are deliberate, but the data contract is still the same Refine contract.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            {[
              {
                label: "Composable filters",
                detail: "Resource pages keep Refine in charge of state, while the top chrome stays product-specific.",
                icon: <ShieldCheck className="h-5 w-5" />,
              },
              {
                label: "Editorial hierarchy",
                detail: "Cards, chart panels, and summaries are arranged for decision-making, not just CRUD completeness.",
                icon: <ChartNoAxesCombined className="h-5 w-5" />,
              },
              {
                label: "Owned surface",
                detail: "All primitives live locally, so changing the visual language does not change the data layer.",
                icon: <Users className="h-5 w-5" />,
              },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="rounded-2xl bg-white p-3 text-slate-700 shadow-sm">{item.icon}</div>
                <div className="mt-4 font-medium text-slate-950">{item.label}</div>
                <div className="mt-2 text-sm leading-6 text-slate-500">{item.detail}</div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Command center posture</CardTitle>
            <CardDescription>A quick read on what leadership would likely care about right now.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-7 text-slate-600">
            <p>
              Expansion is healthy, but three strategic accounts are now risk-stacked with either billing anomalies or
              sync latency, which means retention and support capacity should be reviewed together rather than separately.
            </p>
            <p>
              Automation coverage is high, yet the warning workflows are both tied to teams that already carry more
              reactive load. That usually points to playbook quality debt rather than staffing alone.
            </p>
            <p>
              In a real system, the next step would be to connect these metrics to live backend data through a concrete
              provider instead of the in-memory demo provider.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
