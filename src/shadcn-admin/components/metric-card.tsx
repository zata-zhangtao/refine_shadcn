import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type MetricCardProps = {
  label: string;
  value: string;
  hint: string;
  icon?: ReactNode;
  badge?: string;
};

export function MetricCard({ label, value, hint, icon, badge }: MetricCardProps) {
  return (
    <Card className="rounded-[28px] border-white/70 bg-white/90 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.25)]">
      <CardHeader className="gap-3 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardDescription className="text-slate-500">{label}</CardDescription>
            <CardTitle className="mt-2 text-4xl">{value}</CardTitle>
          </div>
          {icon ? <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">{icon}</div> : null}
        </div>
        {badge ? <Badge variant="outline">{badge}</Badge> : null}
      </CardHeader>
      <CardContent className="text-sm leading-6 text-slate-500">{hint}</CardContent>
    </Card>
  );
}
