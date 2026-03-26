import { ChevronRight, Code2, PanelLeftClose, Sparkles } from "lucide-react";
import { NavLink, Outlet } from "react-router";

import { cn } from "@/lib/utils";
import { resources } from "@/resources";

export function AppShell() {
  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl overflow-hidden rounded-[32px] border border-white/70 bg-white/70 shadow-[0_40px_140px_-72px_rgba(15,23,42,0.55)] backdrop-blur xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="border-b border-slate-200/80 bg-slate-950 px-6 py-8 text-white xl:border-b-0 xl:border-r xl:border-slate-800">
          <div className="mb-10 flex items-start justify-between gap-4">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
                <Sparkles className="h-3.5 w-3.5" />
                2026 架构样板
              </div>
              <h1 className="text-2xl font-semibold tracking-tight">Refine x shadcn</h1>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                左边的导航和卡片来自本地 UI 源码，右边的数据分页和过滤状态由 Refine 托管。
              </p>
            </div>
            <PanelLeftClose className="hidden h-5 w-5 text-slate-500 xl:block" />
          </div>

          <nav className="space-y-2">
            {resources.map((resource) => {
              const Icon = resource.meta.icon;

              return (
                <NavLink
                  key={resource.name}
                  end={resource.list === "/"}
                  to={resource.list}
                  className={({ isActive }) =>
                    cn(
                      "group flex items-center justify-between rounded-2xl px-4 py-3 transition-colors",
                      isActive
                        ? "bg-white text-slate-950"
                        : "text-slate-300 hover:bg-white/5 hover:text-white",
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
                          <div className="text-xs text-slate-400">
                            {resource.name === "dashboard" ? "项目概览" : "数据资源"}
                          </div>
                        </div>
                      </div>
                      <ChevronRight
                        className={cn("h-4 w-4", isActive ? "text-slate-500" : "text-slate-600")}
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-100">
              <Code2 className="h-4 w-4" />
              为什么这样分层
            </div>
            <ul className="space-y-3 text-sm leading-6 text-slate-300">
              <li>Refine 负责资源、查询、分页、URL 同步。</li>
              <li>shadcn 风格组件直接放在项目里，样式和交互完全可改。</li>
              <li>换后端协议时优先替换 provider，不动页面结构。</li>
            </ul>
            <div className="mt-5 rounded-2xl bg-white/10 px-4 py-3 text-xs leading-6 text-slate-300">
              UI 源码位置：`src/components/ui/`
            </div>
          </div>
        </aside>

        <main className="bg-transparent p-4 md:p-6 xl:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
