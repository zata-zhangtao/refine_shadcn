import { ArrowRight, Blocks, Command, Layers3, PanelRightOpen, Sparkles } from "lucide-react";
import { Link } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCompactCurrency } from "@/domain/admin/formatters";
import { createDashboardMetrics } from "@/domain/admin/metrics";
import { adminCollectionsSeed } from "@/domain/admin/data";

const snapshot = createDashboardMetrics(adminCollectionsSeed);

const suiteCards = [
  {
    title: "Refine + shadcn/ui",
    href: "/shadcn/dashboard",
    badge: "Custom Surface",
    description:
      "A premium command center with local-source UI, custom charts, editorial panels, and a product-led visual language.",
    bullets: [
      "Operates like a tailored SaaS control room",
      "Best for teams that care about brand and ownership",
      "Uses official shadcn CLI component source inside the repo",
    ],
    accent:
      "from-sky-500/30 via-cyan-500/10 to-transparent",
  },
  {
    title: "Refine + Ant Design",
    href: "/antd/dashboard",
    badge: "Enterprise Surface",
    description:
      "A denser operations console built for speed, clarity, and conventional enterprise workflows using Ant Design.",
    bullets: [
      "Closer to a classic internal ops product",
      "Best for broad CRUD coverage and familiar enterprise UI",
      "Uses official `@refinedev/antd` table and form integrations",
    ],
    accent:
      "from-indigo-500/30 via-blue-500/10 to-transparent",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.22),transparent_24%),radial-gradient(circle_at_top_right,rgba(99,102,241,0.18),transparent_28%),linear-gradient(180deg,#f8fafc_0%,#edf2ff_100%)] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <Card className="overflow-hidden border-none bg-slate-950 text-white shadow-[0_40px_140px_-72px_rgba(15,23,42,0.65)]">
          <CardHeader className="relative gap-6 p-8 md:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.34),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(129,140,248,0.26),transparent_26%)]" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <Badge className="mb-4 border-white/10 bg-white/10 text-white" variant="outline">
                  Dual Admin Showcase
                </Badge>
                <CardTitle className="text-4xl tracking-tight text-white md:text-5xl">
                  One domain, two admin surfaces, two very different product personalities.
                </CardTitle>
                <CardDescription className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                  Both suites run on the same Refine data model and mock business domain. The difference is how much of the experience is standardized versus how much is designed and owned in local source.
                </CardDescription>
              </div>

              <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200 md:grid-cols-2">
                <div>
                  <div className="text-slate-400">Managed MRR</div>
                  <div className="mt-1 text-2xl font-semibold text-white">
                    {formatCompactCurrency(
                      adminCollectionsSeed.customers.reduce((total, customer) => total + customer.mrr, 0),
                    )}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Live alerts</div>
                  <div className="mt-1 text-2xl font-semibold text-white">
                    {snapshot.alerts.length}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Ops workflows</div>
                  <div className="mt-1 text-2xl font-semibold text-white">
                    {adminCollectionsSeed.automations.length}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Support roster</div>
                  <div className="mt-1 text-2xl font-semibold text-white">
                    {adminCollectionsSeed.team.length}
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        <section className="grid gap-5 lg:grid-cols-2">
          {suiteCards.map((suite) => (
            <Card key={suite.title} className="overflow-hidden">
              <CardHeader className="relative gap-4">
                <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-r ${suite.accent}`} />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <Badge variant="outline">{suite.badge}</Badge>
                    <CardTitle className="mt-4 text-3xl">{suite.title}</CardTitle>
                    <CardDescription className="mt-3 max-w-xl text-base leading-7">
                      {suite.description}
                    </CardDescription>
                  </div>
                  <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                    {suite.title.includes("shadcn") ? (
                      <Sparkles className="h-6 w-6" />
                    ) : (
                      <Blocks className="h-6 w-6" />
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm leading-7 text-slate-600">
                  {suite.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <PanelRightOpen className="mt-1 h-4 w-4 text-slate-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild size="lg" className="rounded-2xl">
                  <Link to={suite.href}>
                    Open Suite
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader>
              <CardTitle>Shared business domain</CardTitle>
              <CardDescription>
                Both interfaces operate on the same operational dataset so the comparison stays honest.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              {[
                {
                  label: "Conversations",
                  value: adminCollectionsSeed.conversations.length,
                  icon: Command,
                },
                {
                  label: "Customers",
                  value: adminCollectionsSeed.customers.length,
                  icon: Layers3,
                },
                {
                  label: "Knowledge articles",
                  value: adminCollectionsSeed.knowledge.length,
                  icon: Sparkles,
                },
                {
                  label: "Automations",
                  value: adminCollectionsSeed.automations.length,
                  icon: Blocks,
                },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-slate-500">{item.label}</div>
                    <item.icon className="h-4 w-4 text-slate-400" />
                  </div>
                  <div className="mt-3 text-3xl font-semibold text-slate-950">{item.value}</div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How to read this repo</CardTitle>
              <CardDescription>
                Refine handles the resource logic in both suites. What changes is the UI system and interaction density.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-7 text-slate-600">
              <p>
                The shadcn suite is the “owned product” version: more custom shells, more expressive layout, more local UI source.
              </p>
              <p>
                The Ant Design suite is the “enterprise operations” version: denser tables, faster CRUD ergonomics, more convention.
              </p>
              <p>
                Both are wired to the same domain so you can compare architecture and user experience without changing the backend contract.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
