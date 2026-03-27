import { ArrowUpRight, Bell, Search, Sparkles } from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type ResourceItem = {
  name: string;
  list: string;
  meta: {
    label: string;
    section: string;
    icon: React.ComponentType<{ className?: string }>;
  };
};

type ShadcnShellProps = {
  resources: readonly ResourceItem[];
};

const routeDescriptions: Record<string, string> = {
  dashboard: "Executive operational pulse across revenue, risk, team, and automation systems.",
  conversations: "Queue management, SLA visibility, and customer-thread prioritization.",
  customers: "Portfolio health, expansion posture, and renewal pressure for managed accounts.",
  knowledge: "Editorial operations, article performance, and linked workflow coverage.",
  automations: "Reliability and ROI view for workflows that keep the command center efficient.",
  team: "Capacity planning and frontline performance across ops specialists.",
  settings: "Governance, routing preferences, editor defaults, and incident policy controls.",
};

export function ShadcnShell({ resources }: ShadcnShellProps) {
  const location = useLocation();
  const currentSlug = location.pathname.split("/").filter(Boolean).at(-1) ?? "dashboard";
  const currentLabel =
    resources.find((resource) => resource.list.endsWith(`/${currentSlug}`))?.meta.label ?? "Dashboard";

  const groupedResources = resources.reduce<Record<string, ResourceItem[]>>((groups, resource) => {
    groups[resource.meta.section] = groups[resource.meta.section] ?? [];
    groups[resource.meta.section].push(resource);
    return groups;
  }, {});

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.18),transparent_22%),radial-gradient(circle_at_top_right,rgba(165,180,252,0.16),transparent_28%),linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] p-4 md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-[1600px] overflow-hidden rounded-[32px] border border-white/70 bg-white/70 shadow-[0_40px_140px_-72px_rgba(15,23,42,0.55)] backdrop-blur xl:grid-cols-[292px_minmax(0,1fr)]">
        <aside className="border-b border-slate-200/70 bg-slate-950 px-5 py-6 text-white xl:border-r xl:border-b-0 xl:px-6 xl:py-8">
          <div className="mb-8">
            <Badge className="border-white/10 bg-white/10 text-white" variant="outline">
              shadcn Command Center
            </Badge>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <div className="text-2xl font-semibold tracking-tight">Ops Atlas</div>
                <div className="mt-2 text-sm leading-6 text-slate-400">
                  A premium operations cockpit with local-source UI and a product-first visual language.
                </div>
              </div>
              <Sparkles className="mt-1 h-5 w-5 text-slate-400" />
            </div>
          </div>

          <div className="space-y-6">
            {Object.entries(groupedResources).map(([section, sectionResources]) => (
              <div key={section}>
                <div className="mb-2 px-3 text-[11px] font-medium uppercase tracking-[0.24em] text-slate-500">
                  {section}
                </div>
                <div className="space-y-2">
                  {sectionResources.map((resource) => {
                    const Icon = resource.meta.icon;

                    return (
                      <NavLink
                        key={resource.name}
                        end={resource.list.endsWith("/dashboard")}
                        to={resource.list}
                        className={({ isActive }) =>
                          cn(
                            "flex items-center justify-between rounded-2xl px-3 py-3 transition-colors",
                            isActive
                              ? "bg-white text-slate-950"
                              : "text-slate-300 hover:bg-white/8 hover:text-white",
                          )
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <div className="flex items-center gap-3">
                              <div
                                className={cn(
                                  "rounded-xl p-2",
                                  isActive ? "bg-slate-100 text-slate-900" : "bg-white/10 text-slate-200",
                                )}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <div className="text-sm font-medium">{resource.meta.label}</div>
                                <div className="text-xs text-slate-400">/{resource.name}</div>
                              </div>
                            </div>
                            <ArrowUpRight className={cn("h-4 w-4", isActive ? "text-slate-500" : "text-slate-600")} />
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm font-medium text-slate-100">Why this suite feels product-led</div>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
              <li>The information architecture is still Refine-driven.</li>
              <li>The surface area is fully local and stylable.</li>
              <li>The experience aims for “premium ops” instead of default back-office chrome.</li>
            </ul>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col">
          <header className="border-b border-slate-200/70 px-4 py-4 md:px-6 xl:px-8">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
                  <span>shadcn suite</span>
                  <span>/</span>
                  <span>{currentLabel}</span>
                </div>
                <div className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                  {currentLabel}
                </div>
                <div className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                  {routeDescriptions[currentSlug]}
                </div>
              </div>

              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <div className="relative min-w-[240px]">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input className="h-11 rounded-2xl border-slate-200 bg-white pl-9" placeholder="Search the suite surface..." />
                </div>
                <Button asChild variant="outline" className="h-11 rounded-2xl">
                  <NavLink to="/antd/dashboard">Switch To Ant Design</NavLink>
                </Button>
                <Button variant="secondary" className="h-11 rounded-2xl bg-slate-100 px-3">
                  <Bell className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="hidden h-10 md:block" />
                <div className="flex items-center gap-3">
                  <Avatar className="h-11 w-11 border border-slate-200 bg-white">
                    <AvatarFallback className="bg-slate-950 text-white">OA</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">
                    <div className="font-medium text-slate-950">Ops Atlas Admin</div>
                    <div className="text-slate-500">Command center owner</div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="min-w-0 flex-1 p-4 md:p-6 xl:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
