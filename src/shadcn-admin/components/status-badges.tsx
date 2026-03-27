import type { VariantProps } from "class-variance-authority";

import type { badgeVariants } from "@/components/ui/badge";
import type {
  AutomationStatus,
  ConversationPriority,
  ConversationStatus,
  CustomerHealth,
  KnowledgeStatus,
  Sentiment,
  TeamStatus,
} from "@/domain/admin/types";

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];
type BadgeTone = {
  variant: BadgeVariant;
  className?: string;
};

export function getConversationStatusTone(status: ConversationStatus): BadgeTone {
  if (status === "escalated") {
    return { variant: "destructive", className: "bg-rose-50 text-rose-700 border-rose-200" };
  }

  if (status === "active") {
    return { variant: "secondary", className: "bg-sky-50 text-sky-700 border-sky-200" };
  }

  if (status === "pending") {
    return { variant: "outline", className: "bg-amber-50 text-amber-700 border-amber-200" };
  }

  return { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200" };
}

export function getPriorityTone(priority: ConversationPriority): BadgeTone {
  if (priority === "critical") {
    return { variant: "destructive", className: "bg-rose-50 text-rose-700 border-rose-200" };
  }

  if (priority === "high") {
    return { variant: "outline", className: "bg-amber-50 text-amber-700 border-amber-200" };
  }

  if (priority === "medium") {
    return { variant: "secondary", className: "bg-slate-100 text-slate-700 border-slate-200" };
  }

  return { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200" };
}

export function getSentimentTone(sentiment: Sentiment): BadgeTone {
  if (sentiment === "negative") {
    return { variant: "destructive", className: "bg-rose-50 text-rose-700 border-rose-200" };
  }

  if (sentiment === "positive") {
    return { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200" };
  }

  return { variant: "outline", className: "bg-slate-100 text-slate-700 border-slate-200" };
}

export function getHealthTone(health: CustomerHealth): BadgeTone {
  if (health === "risk") {
    return { variant: "destructive", className: "bg-rose-50 text-rose-700 border-rose-200" };
  }

  if (health === "watch") {
    return { variant: "outline", className: "bg-amber-50 text-amber-700 border-amber-200" };
  }

  return { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200" };
}

export function getKnowledgeTone(status: KnowledgeStatus): BadgeTone {
  if (status === "draft") {
    return { variant: "secondary" };
  }

  if (status === "review") {
    return { variant: "outline", className: "bg-amber-50 text-amber-700 border-amber-200" };
  }

  return { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200" };
}

export function getAutomationTone(status: AutomationStatus): BadgeTone {
  if (status === "paused") {
    return { variant: "secondary" };
  }

  if (status === "warning") {
    return { variant: "outline", className: "bg-amber-50 text-amber-700 border-amber-200" };
  }

  return { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200" };
}

export function getTeamTone(status: TeamStatus): BadgeTone {
  if (status === "offline") {
    return { variant: "secondary" };
  }

  if (status === "focus") {
    return { variant: "outline", className: "bg-violet-50 text-violet-700 border-violet-200" };
  }

  return { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200" };
}
