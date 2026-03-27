import { dashboardSnapshotSeed } from "@/domain/admin/data";
import type { AdminCollections, CustomerRecord, TeamMemberRecord } from "@/domain/admin/types";

function sumBy<TRecord>(records: TRecord[], selector: (record: TRecord) => number) {
  return records.reduce((total, record) => total + selector(record), 0);
}

function averageBy<TRecord>(records: TRecord[], selector: (record: TRecord) => number) {
  if (!records.length) {
    return 0;
  }

  return sumBy(records, selector) / records.length;
}

export function createDashboardMetrics(collections: AdminCollections) {
  const totalMrr = sumBy(collections.customers, (customer) => customer.mrr);
  const atRiskCustomers = collections.customers.filter((customer) => customer.health === "risk");
  const escalatedConversations = collections.conversations.filter(
    (conversation) => conversation.status === "escalated",
  );
  const automationCoverage = averageBy(collections.automations, (automation) => automation.successRate);

  return {
    headline: [
      {
        label: "Managed MRR",
        value: `$${Math.round(totalMrr / 1000)}k`,
        hint: "Customer portfolio under active ops management",
      },
      {
        label: "At-risk renewals",
        value: `${atRiskCustomers.length}`,
        hint: "Accounts needing executive intervention this quarter",
      },
      {
        label: "Escalations live",
        value: `${escalatedConversations.length}`,
        hint: "Conversations currently in engineering or finance watch",
      },
      {
        label: "Automation reliability",
        value: `${Math.round(automationCoverage * 100)}%`,
        hint: "Average success rate across active ops workflows",
      },
    ],
    revenueTrend: dashboardSnapshotSeed.revenueTrend,
    queueLoad: dashboardSnapshotSeed.queueLoad,
    activity: dashboardSnapshotSeed.activity,
    alerts: dashboardSnapshotSeed.alerts,
    atRiskCustomers,
    topOperators: [...collections.team]
      .sort((left, right) => right.csat - left.csat || left.firstResponseMinutes - right.firstResponseMinutes)
      .slice(0, 4),
  };
}

export function createCustomerSegments(customers: CustomerRecord[]) {
  return [
    {
      label: "Healthy",
      value: customers.filter((customer) => customer.health === "healthy").length,
    },
    {
      label: "Watch",
      value: customers.filter((customer) => customer.health === "watch").length,
    },
    {
      label: "Risk",
      value: customers.filter((customer) => customer.health === "risk").length,
    },
  ];
}

export function createTeamHighlights(team: TeamMemberRecord[]) {
  const online = team.filter((member) => member.status === "online").length;
  const avgCsat = averageBy(team, (member) => member.csat);
  const avgFrt = averageBy(team, (member) => member.firstResponseMinutes);
  const avgUtilization = averageBy(team, (member) => member.utilization);

  return [
    { label: "Agents online", value: `${online}/${team.length}` },
    { label: "Avg. CSAT", value: `${Math.round(avgCsat)}%` },
    { label: "Avg. FRT", value: `${avgFrt.toFixed(1)}m` },
    { label: "Utilization", value: `${Math.round(avgUtilization)}%` },
  ];
}
