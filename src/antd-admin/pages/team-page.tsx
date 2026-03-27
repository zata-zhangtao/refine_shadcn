import { SearchOutlined } from "@ant-design/icons";
import type { CrudFilters } from "@refinedev/core";
import { useTable } from "@refinedev/antd";
import {
  Card,
  Col,
  Descriptions,
  Drawer,
  Input,
  Progress,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Typography,
} from "antd";
import { useState } from "react";

import { renderTeamStatusTag } from "@/antd-admin/components/status-tags";
import { getFilterValue } from "@/antd-admin/lib/filters";
import { adminCollectionsSeed } from "@/domain/admin/data";
import { createTeamHighlights } from "@/domain/admin/metrics";
import type { TeamMemberRecord, TeamStatus } from "@/domain/admin/types";

const { Title, Text } = Typography;

function buildTeamFilters(query: string, status: "all" | TeamStatus, queue: "all" | string) {
  const nextFilters: CrudFilters = [];

  if (query.trim()) {
    nextFilters.push({ field: "search", operator: "contains", value: query.trim() });
  }

  if (status !== "all") {
    nextFilters.push({ field: "status", operator: "eq", value: status });
  }

  if (queue !== "all") {
    nextFilters.push({ field: "queue", operator: "eq", value: queue });
  }

  return nextFilters;
}

const teamHighlights = createTeamHighlights(adminCollectionsSeed.team);
const queueOptions = Array.from(new Set(adminCollectionsSeed.team.map((member) => member.queue)));

export function AntdTeamPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMemberRecord | null>(null);
  const { tableProps, filters, setFilters, setCurrentPage } = useTable<TeamMemberRecord>({
    resource: "team",
    pagination: { pageSize: 8, mode: "server" },
    sorters: {
      initial: [{ field: "csat", order: "desc" }],
    },
    syncWithLocation: true,
  });

  const query = String(getFilterValue(filters, "search") ?? "");
  const status = (getFilterValue(filters, "status") as "all" | TeamStatus | undefined) ?? "all";
  const queue = (getFilterValue(filters, "queue") as "all" | string | undefined) ?? "all";

  const updateFilters = (nextQuery: string, nextStatus: "all" | TeamStatus, nextQueue: "all" | string) => {
    setCurrentPage(1);
    setFilters(buildTeamFilters(nextQuery, nextStatus, nextQueue), "replace");
  };

  return (
    <Space direction="vertical" size={16} style={{ display: "flex" }}>
      <Card>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} xl={14}>
            <Space direction="vertical" size={8}>
              <Title level={2} style={{ margin: 0 }}>
                Team operations
              </Title>
              <Text type="secondary">
                Roster health, response quality, and queue assignment in one operations view.
              </Text>
            </Space>
          </Col>
          <Col xs={24} xl={10}>
            <Space wrap style={{ justifyContent: "flex-end", width: "100%" }}>
              <Input
                allowClear
                prefix={<SearchOutlined />}
                placeholder="Search name, role, or timezone"
                value={query}
                onChange={(event) => updateFilters(event.target.value, status, queue)}
                style={{ width: 260 }}
              />
              <Select
                value={status}
                style={{ width: 160 }}
                onChange={(value) => updateFilters(query, value as "all" | TeamStatus, queue)}
                options={[
                  { label: "All statuses", value: "all" },
                  { label: "Online", value: "online" },
                  { label: "Focus", value: "focus" },
                  { label: "Offline", value: "offline" },
                ]}
              />
              <Select
                value={queue}
                style={{ width: 200 }}
                onChange={(value) => updateFilters(query, status, value)}
                options={[{ label: "All queues", value: "all" }, ...queueOptions.map((value) => ({ label: value, value }))]}
              />
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]}>
        {teamHighlights.map((item) => (
          <Col xs={24} md={12} xl={6} key={item.label}>
            <Card>
              <Statistic title={item.label} value={item.value} />
            </Card>
          </Col>
        ))}
      </Row>

      <Card title="Frontline roster">
        <Table<TeamMemberRecord>
          rowKey="id"
          {...tableProps}
          pagination={
            tableProps.pagination
              ? {
                  ...tableProps.pagination,
                  showSizeChanger: false,
                }
              : false
          }
          scroll={{ x: 1160 }}
          onRow={(record) => ({
            onClick: () => setSelectedMember(record),
          })}
          columns={[
            {
              title: "Operator",
              key: "name",
              fixed: "left",
              width: 220,
              render: (_, record) => (
                <Space direction="vertical" size={0}>
                  <Text strong>{record.name}</Text>
                  <Text type="secondary">{record.role}</Text>
                </Space>
              ),
            },
            {
              title: "Queue",
              dataIndex: "queue",
              key: "queue",
              width: 180,
            },
            {
              title: "Status",
              dataIndex: "status",
              key: "status",
              width: 120,
              render: (value: TeamStatus) => renderTeamStatusTag(value),
            },
            {
              title: "Active conv.",
              dataIndex: "activeConversations",
              key: "activeConversations",
              width: 120,
              align: "right",
            },
            {
              title: "CSAT",
              dataIndex: "csat",
              key: "csat",
              width: 120,
              align: "right",
              render: (value: number) => `${value}%`,
            },
            {
              title: "First response",
              dataIndex: "firstResponseMinutes",
              key: "firstResponseMinutes",
              width: 140,
              align: "right",
              render: (value: number) => `${value}m`,
            },
            {
              title: "Utilization",
              dataIndex: "utilization",
              key: "utilization",
              width: 220,
              render: (value: number) => <Progress percent={value} size="small" />,
            },
            {
              title: "Timezone",
              dataIndex: "timezone",
              key: "timezone",
              width: 120,
            },
          ]}
        />
      </Card>

      <Drawer
        title={selectedMember?.name}
        open={Boolean(selectedMember)}
        onClose={() => setSelectedMember(null)}
        width={520}
      >
        {selectedMember ? (
          <Descriptions
            bordered
            column={1}
            items={[
              { key: "role", label: "Role", children: selectedMember.role },
              { key: "queue", label: "Queue", children: selectedMember.queue },
              { key: "status", label: "Status", children: renderTeamStatusTag(selectedMember.status) },
              { key: "active", label: "Active conversations", children: selectedMember.activeConversations },
              { key: "csat", label: "CSAT", children: `${selectedMember.csat}%` },
              { key: "frt", label: "First response", children: `${selectedMember.firstResponseMinutes}m` },
              { key: "utilization", label: "Utilization", children: `${selectedMember.utilization}%` },
              { key: "timezone", label: "Timezone", children: selectedMember.timezone },
            ]}
          />
        ) : null}
      </Drawer>
    </Space>
  );
}
