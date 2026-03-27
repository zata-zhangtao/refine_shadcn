export type ConversationStatus = "active" | "pending" | "escalated" | "resolved";
export type ConversationPriority = "low" | "medium" | "high" | "critical";
export type Channel = "Web" | "App" | "Email" | "WeCom";
export type Sentiment = "positive" | "neutral" | "negative";

export type ConversationRecord = {
  id: string;
  customerId: string;
  customerName: string;
  company: string;
  channel: Channel;
  status: ConversationStatus;
  priority: ConversationPriority;
  sentiment: Sentiment;
  queue: string;
  assignee: string;
  region: string;
  lastMessage: string;
  tags: string[];
  messageCount: number;
  slaRisk: "low" | "medium" | "high";
  firstResponseMinutes: number;
  csat: number;
  updatedAt: string;
};

export type CustomerTier = "Starter" | "Growth" | "Enterprise" | "Strategic";
export type CustomerHealth = "healthy" | "watch" | "risk";

export type CustomerRecord = {
  id: string;
  company: string;
  owner: string;
  tier: CustomerTier;
  region: string;
  industry: string;
  mrr: number;
  seats: number;
  usagePercent: number;
  health: CustomerHealth;
  renewalDate: string;
  openConversations: number;
  nrr: number;
  onboardingStage: "Live" | "Expansion" | "Renewal";
};

export type KnowledgeStatus = "published" | "draft" | "review";

export type KnowledgeRecord = {
  id: string;
  title: string;
  category: string;
  owner: string;
  locale: string;
  status: KnowledgeStatus;
  views: number;
  helpfulRate: number;
  updatedAt: string;
  linkedAutomation: string;
};

export type AutomationStatus = "healthy" | "warning" | "paused";

export type AutomationRecord = {
  id: string;
  name: string;
  trigger: string;
  owner: string;
  status: AutomationStatus;
  successRate: number;
  monthlyRuns: number;
  savedHours: number;
  lastRun: string;
  linkedQueue: string;
};

export type TeamStatus = "online" | "focus" | "offline";

export type TeamMemberRecord = {
  id: string;
  name: string;
  role: string;
  queue: string;
  status: TeamStatus;
  activeConversations: number;
  csat: number;
  firstResponseMinutes: number;
  utilization: number;
  timezone: string;
};

export type RevenuePoint = {
  month: string;
  expansionMrr: number;
  renewals: number;
  churnRisk: number;
};

export type QueuePoint = {
  queue: string;
  active: number;
  escalated: number;
};

export type ActivityItem = {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "neutral" | "positive" | "warning" | "critical";
};

export type AlertItem = {
  id: string;
  title: string;
  description: string;
  severity: "info" | "warning" | "critical";
};

export type AdminCollections = {
  conversations: ConversationRecord[];
  customers: CustomerRecord[];
  knowledge: KnowledgeRecord[];
  automations: AutomationRecord[];
  team: TeamMemberRecord[];
};

export type DashboardSnapshot = {
  revenueTrend: RevenuePoint[];
  queueLoad: QueuePoint[];
  activity: ActivityItem[];
  alerts: AlertItem[];
};
