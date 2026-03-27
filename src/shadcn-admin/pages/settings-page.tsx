import { BellRing, LockKeyhole, Save, Settings2, Workflow } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

export function ShadcnSettingsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="gap-4">
          <Badge variant="outline">System posture</Badge>
          <CardTitle className="text-3xl">Command center settings</CardTitle>
          <CardDescription className="max-w-3xl text-base leading-7">
            This surface groups policy, notifications, queue routing, and editorial defaults into one operating profile.
          </CardDescription>
        </CardHeader>
      </Card>

      <section className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Workflow className="h-5 w-5 text-slate-500" />
              Queue routing
            </CardTitle>
            <CardDescription>Controls that define how new work is distributed across operators.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="text-sm font-medium text-slate-700">Default escalation owner</div>
              <Select defaultValue="aria">
                <SelectTrigger className="rounded-2xl bg-white">
                  <SelectValue placeholder="Select owner" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aria">Aria Liu</SelectItem>
                  <SelectItem value="maya">Maya Chen</SelectItem>
                  <SelectItem value="ivy">Ivy Lin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-slate-700">SLA threshold (minutes)</div>
              <Input defaultValue="15" className="rounded-2xl bg-white" />
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <div className="font-medium text-slate-950">Auto-promote critical billing anomalies</div>
                <div className="text-sm text-slate-500">Routes invoice spikes straight into the billing war room.</div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <div className="font-medium text-slate-950">Allow AI draft responses</div>
                <div className="text-sm text-slate-500">Prepares agent drafts but keeps human review mandatory.</div>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BellRing className="h-5 w-5 text-slate-500" />
              Alerting & reviews
            </CardTitle>
            <CardDescription>How the suite surfaces noisy events and executive risk.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="text-sm font-medium text-slate-700">Daily digest audience</div>
              <Input defaultValue="ops-leads@opsatlas.dev, exec-reviews@opsatlas.dev" className="rounded-2xl bg-white" />
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-slate-700">Review summary prompt</div>
              <Textarea
                className="min-h-[140px] rounded-3xl bg-white"
                defaultValue="Summarize renewal risk, automation degradation, and frontline staffing pressure in one operating brief."
              />
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <div className="font-medium text-slate-950">Escalate critical alerts to exec channel</div>
                <div className="text-sm text-slate-500">Posts red events into the executive war-room feed automatically.</div>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings2 className="h-5 w-5 text-slate-500" />
              Editorial defaults
            </CardTitle>
            <CardDescription>Controls for the knowledge and playbook operating model.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="text-sm font-medium text-slate-700">Default locale</div>
              <Select defaultValue="en-US">
                <SelectTrigger className="rounded-2xl bg-white">
                  <SelectValue placeholder="Locale" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en-US">en-US</SelectItem>
                  <SelectItem value="zh-CN">zh-CN</SelectItem>
                  <SelectItem value="ja-JP">ja-JP</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-slate-700">Draft workflow notes</div>
              <Textarea
                className="min-h-[120px] rounded-3xl bg-white"
                defaultValue="All billing-impacting content requires review by Finance Ops before publication."
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LockKeyhole className="h-5 w-5 text-slate-500" />
              Governance
            </CardTitle>
            <CardDescription>Policy flags that gate high-risk actions in the workspace.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <div className="font-medium text-slate-950">Block customer deletion</div>
                <div className="text-sm text-slate-500">Enabled to match the shared ACL demo policy.</div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div>
                <div className="font-medium text-slate-950">Require review for knowledge deletion</div>
                <div className="text-sm text-slate-500">Keeps editorial content protected from accidental loss.</div>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex justify-end">
              <Button className="rounded-2xl">
                <Save className="h-4 w-4" />
                Save policy changes
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
