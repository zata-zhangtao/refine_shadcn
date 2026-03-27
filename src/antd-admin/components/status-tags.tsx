import { Tag } from "antd";

import type {
  AutomationStatus,
  ConversationPriority,
  ConversationStatus,
  CustomerHealth,
  KnowledgeStatus,
  Sentiment,
  TeamStatus,
} from "@/domain/admin/types";

function buildTag(label: string, color: string) {
  return (
    <Tag bordered={false} color={color} style={{ marginInlineEnd: 0, textTransform: "capitalize" }}>
      {label}
    </Tag>
  );
}

export function renderConversationStatusTag(status: ConversationStatus) {
  if (status === "escalated") {
    return buildTag(status, "red");
  }

  if (status === "active") {
    return buildTag(status, "processing");
  }

  if (status === "pending") {
    return buildTag(status, "gold");
  }

  return buildTag(status, "green");
}

export function renderPriorityTag(priority: ConversationPriority) {
  if (priority === "critical") {
    return buildTag(priority, "red");
  }

  if (priority === "high") {
    return buildTag(priority, "volcano");
  }

  if (priority === "medium") {
    return buildTag(priority, "blue");
  }

  return buildTag(priority, "green");
}

export function renderSentimentTag(sentiment: Sentiment) {
  if (sentiment === "negative") {
    return buildTag(sentiment, "red");
  }

  if (sentiment === "positive") {
    return buildTag(sentiment, "green");
  }

  return buildTag(sentiment, "default");
}

export function renderHealthTag(health: CustomerHealth) {
  if (health === "risk") {
    return buildTag(health, "red");
  }

  if (health === "watch") {
    return buildTag(health, "gold");
  }

  return buildTag(health, "green");
}

export function renderKnowledgeStatusTag(status: KnowledgeStatus) {
  if (status === "draft") {
    return buildTag(status, "default");
  }

  if (status === "review") {
    return buildTag(status, "gold");
  }

  return buildTag(status, "green");
}

export function renderAutomationStatusTag(status: AutomationStatus) {
  if (status === "paused") {
    return buildTag(status, "default");
  }

  if (status === "warning") {
    return buildTag(status, "gold");
  }

  return buildTag(status, "green");
}

export function renderTeamStatusTag(status: TeamStatus) {
  if (status === "offline") {
    return buildTag(status, "default");
  }

  if (status === "focus") {
    return buildTag(status, "purple");
  }

  return buildTag(status, "green");
}

export function renderSeverityTag(severity: "info" | "warning" | "critical") {
  if (severity === "critical") {
    return buildTag(severity, "red");
  }

  if (severity === "warning") {
    return buildTag(severity, "gold");
  }

  return buildTag(severity, "blue");
}
