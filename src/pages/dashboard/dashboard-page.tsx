import { ArrowRight, Layers3, ShieldCheck, TableProperties } from "lucide-react";
import { Link } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { chatHistorySeed } from "@/data/chat-history";

const stats = [
  {
    label: "活跃对话",
    value: chatHistorySeed.filter((item) => item.status === "active").length,
    hint: "由 mock provider 驱动，可替换为 REST / GraphQL",
    icon: Layers3,
  },
  {
    label: "升级工单",
    value: chatHistorySeed.filter((item) => item.status === "escalated").length,
    hint: "ACL 与动作按钮可以继续叠加到资源层",
    icon: ShieldCheck,
  },
  {
    label: "本地 UI 组件",
    value: 5,
    hint: "按钮、卡片、表格、输入框、Badge 都在仓库内",
    icon: TableProperties,
  },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-none bg-slate-950 text-white">
        <CardHeader className="relative gap-4 p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.35),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(129,140,248,0.28),transparent_24%)]" />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Badge className="mb-3 bg-white/10 text-white" variant="outline">
                示例项目入口
              </Badge>
              <CardTitle className="text-3xl text-white md:text-4xl">
                把 Refine 的数据能力，接到你自己掌控的 UI 上。
              </CardTitle>
              <CardDescription className="mt-3 max-w-xl text-slate-300">
                这个首页不依赖现成中台组件库。列表页的分页、筛选、排序由 Refine 管，界面皮肤完全由本地组件负责。
              </CardDescription>
            </div>
            <Button asChild size="lg" className="rounded-2xl bg-white text-slate-950 hover:bg-slate-100">
              <Link to="/chat-history">
                打开对话历史
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardHeader>
      </Card>

      <section className="grid gap-4 md:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.label}>
              <CardHeader className="gap-3 pb-3">
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant="outline">Live sample</Badge>
                </div>
                <CardDescription>{item.label}</CardDescription>
                <CardTitle className="text-4xl">{item.value}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-6 text-slate-500">{item.hint}</CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>这个示例包含什么</CardTitle>
            <CardDescription>围绕一个最小可解释的中台页面来组织代码。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-7 text-slate-600">
            <p>
              `src/providers/data-provider.ts` 负责资源数据的查询、排序、过滤和分页，这一层就是
              Refine 的“逻辑大脑”接入点。
            </p>
            <p>
              `src/components/ui/` 下的组件直接归你所有。要改圆角、层次、动画或视觉语言，不需要等第三方库开放 token。
            </p>
            <p>
              页面本身只做拼装，保持“逻辑标准化，视觉源码化”的边界清晰。
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>下一步演进建议</CardTitle>
            <CardDescription>把这个样板扩成真实项目时，优先替换这些点。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-7 text-slate-600">
            <p>1. 把 mock provider 换成 REST、GraphQL 或内部 BFF provider。</p>
            <p>2. 接入鉴权和真实 ACL，把示例里的只读规则升级成角色策略。</p>
            <p>3. 为表格补充编辑抽屉、详情页和命令式快捷操作。</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
