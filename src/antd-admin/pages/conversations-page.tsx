import { SearchOutlined, ThunderboltOutlined } from "@ant-design/icons";
import type { CrudFilters } from "@refinedev/core";
import { useTable } from "@refinedev/antd";
import {
  Alert,
  Button,
  Card,
  Col,
  Descriptions,
  Drawer,
  Input,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
} from "antd";
import { useState } from "react";

import {
  renderConversationStatusTag,
  renderPriorityTag,
  renderSentimentTag,
} from "@/antd-admin/components/status-tags";
import { getFilterValue } from "@/antd-admin/lib/filters";
import { adminCollectionsSeed } from "@/domain/admin/data";
import { formatDateTime } from "@/domain/admin/formatters";
import type { ConversationPriority, ConversationRecord, ConversationStatus } from "@/domain/admin/types";

const { Title, Text } = Typography;

function buildConversationFilters(
  query: string,
  status: "all" | ConversationStatus,
  priority: "all" | ConversationPriority,
) {
  const nextFilters: CrudFilters = [];

  if (query.trim()) {
    nextFilters.push({ field: "search", operator: "contains", value: query.trim() });
  }

  if (status !== "all") {
    nextFilters.push({ field: "status", operator: "eq", value: status });
  }

  if (priority !== "all") {
    nextFilters.push({ field: "priority", operator: "eq", value: priority });
  }

  return nextFilters;
}

export function AntdConversationsPage() {
  const [selectedConversation, setSelectedConversation] = useState<ConversationRecord | null>(null);
  const { tableProps, filters, setFilters, setCurrentPage } = useTable<ConversationRecord>({
    resource: "conversations",
    pagination: { pageSize: 8, mode: "server" },
    sorters: {
      initial: [{ field: "updatedAt", order: "desc" }],
    },
    syncWithLocation: true,
  });

  const query = String(getFilterValue(filters, "search") ?? "");
  const status = (getFilterValue(filters, "status") as "all" | ConversationStatus | undefined) ?? "all";
  const priority = (getFilterValue(filters, "priority") as "all" | ConversationPriority | undefined) ?? "all";

  const updateFilters = (
    nextQuery: string,
    nextStatus: "all" | ConversationStatus,
    nextPriority: "all" | ConversationPriority,
  ) => {
    setCurrentPage(1);
    setFilters(buildConversationFilters(nextQuery, nextStatus, nextPriority), "replace");
  };

  return (
    <Space direction="vertical" size={16} style={{ display: "flex" }}>
      <Card>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} xl={14}>
            <Space direction="vertical" size={8}>
              <Tag color="blue" bordered={false} style={{ width: "fit-content" }}>
                Queue command
              </Tag>
              <Title level={2} style={{ margin: 0 }}>
                Conversation operations
              </Title>
              <Text type="secondary">
                Refine controls the table state and server-style pagination. Ant Design handles the high-density
                enterprise workflow surface.
              </Text>
            </Space>
          </Col>
          <Col xs={24} xl={10}>
            <Space wrap style={{ justifyContent: "flex-end", width: "100%" }}>
              <Input
                allowClear
                prefix={<SearchOutlined />}
                placeholder="Search company, assignee, or context"
                value={query}
                onChange={(event) => updateFilters(event.target.value, status, priority)}
                style={{ width: 280 }}
              />
              <Select
                value={status}
                style={{ width: 160 }}
                onChange={(value) => updateFilters(query, value as "all" | ConversationStatus, priority)}
                options={[
                  { label: "All statuses", value: "all" },
                  { label: "Active", value: "active" },
                  { label: "Pending", value: "pending" },
                  { label: "Escalated", value: "escalated" },
                  { label: "Resolved", value: "resolved" },
                ]}
              />
              <Select
                value={priority}
                style={{ width: 160 }}
                onChange={(value) => updateFilters(query, status, value as "all" | ConversationPriority)}
                options={[
                  { label: "All priorities", value: "all" },
                  { label: "Low", value: "low" },
                  { label: "Medium", value: "medium" },
                  { label: "High", value: "high" },
                  { label: "Critical", value: "critical" },
                ]}
              />
              <Button icon={<ThunderboltOutlined />}>Escalation policy</Button>
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Escalations"
              value={adminCollectionsSeed.conversations.filter((conversation) => conversation.status === "escalated").length}
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Open volume"
              value={adminCollectionsSeed.conversations.filter((conversation) => conversation.status !== "resolved").length}
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Avg FRT"
              value={(
                adminCollectionsSeed.conversations.reduce((sum, conversation) => sum + conversation.firstResponseMinutes, 0) /
                adminCollectionsSeed.conversations.length
              ).toFixed(1)}
              suffix="m"
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Conversation CSAT"
              value={Math.round(
                adminCollectionsSeed.conversations.reduce((sum, conversation) => sum + conversation.csat, 0) /
                  adminCollectionsSeed.conversations.length,
              )}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      <Alert
        type="warning"
        showIcon
        message="Escalated finance and platform tickets are clustered in the same renewal cohort."
        description="Use this queue to triage urgency and open the drawer for full context on the affected customer thread."
      />

      <Card title="Queue overview">
        <Table<ConversationRecord>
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
          scroll={{ x: 1280 }}
          onRow={(record) => ({
            onClick: () => setSelectedConversation(record),
          })}
          columns={[
            {
              title: "Customer",
              key: "customer",
              fixed: "left",
              width: 220,
              render: (_, record) => (
                <Space direction="vertical" size={0}>
                  <Text strong>{record.company}</Text>
                  <Text type="secondary">{record.customerName}</Text>
                </Space>
              ),
            },
            {
              title: "Context",
              dataIndex: "lastMessage",
              key: "lastMessage",
              width: 360,
              render: (value: string, record) => (
                <Space direction="vertical" size={8}>
                  <Text>{value}</Text>
                  <Space wrap>
                    {record.tags.map((tag) => (
                      <Tag key={tag}>#{tag}</Tag>
                    ))}
                  </Space>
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
              title: "Priority",
              dataIndex: "priority",
              key: "priority",
              width: 120,
              render: (value: ConversationPriority) => renderPriorityTag(value),
            },
            {
              title: "Status",
              dataIndex: "status",
              key: "status",
              width: 120,
              render: (value: ConversationStatus) => renderConversationStatusTag(value),
            },
            {
              title: "Sentiment",
              dataIndex: "sentiment",
              key: "sentiment",
              width: 120,
              render: (value: ConversationRecord["sentiment"]) => renderSentimentTag(value),
            },
            {
              title: "Owner",
              dataIndex: "assignee",
              key: "assignee",
              width: 140,
            },
            {
              title: "Updated",
              dataIndex: "updatedAt",
              key: "updatedAt",
              width: 160,
              render: (value: string) => formatDateTime(value),
            },
          ]}
        />
      </Card>

      <Drawer
        title={selectedConversation?.company}
        open={Boolean(selectedConversation)}
        onClose={() => setSelectedConversation(null)}
        width={520}
      >
        {selectedConversation ? (
          <Space direction="vertical" size={16} style={{ display: "flex" }}>
            <Descriptions
              bordered
              column={1}
              items={[
                { key: "customer", label: "Customer", children: selectedConversation.customerName },
                { key: "queue", label: "Queue", children: selectedConversation.queue },
                { key: "owner", label: "Assignee", children: selectedConversation.assignee },
                { key: "region", label: "Region", children: selectedConversation.region },
                { key: "channel", label: "Channel", children: selectedConversation.channel },
                { key: "updated", label: "Updated", children: formatDateTime(selectedConversation.updatedAt) },
              ]}
            />
            <Card size="small" title="Operational state">
              <Space wrap>
                {renderConversationStatusTag(selectedConversation.status)}
                {renderPriorityTag(selectedConversation.priority)}
                {renderSentimentTag(selectedConversation.sentiment)}
              </Space>
              <Descriptions
                column={1}
                style={{ marginTop: 16 }}
                items={[
                  { key: "messages", label: "Messages", children: selectedConversation.messageCount },
                  { key: "frt", label: "First response", children: `${selectedConversation.firstResponseMinutes}m` },
                  { key: "csat", label: "CSAT", children: `${selectedConversation.csat}%` },
                  { key: "risk", label: "SLA risk", children: selectedConversation.slaRisk },
                ]}
              />
            </Card>
            <Card size="small" title="Last message">
              <Text>{selectedConversation.lastMessage}</Text>
              <Space wrap style={{ display: "flex", marginTop: 12 }}>
                {selectedConversation.tags.map((tag) => (
                  <Tag key={tag}>#{tag}</Tag>
                ))}
              </Space>
            </Card>
          </Space>
        ) : null}
      </Drawer>
    </Space>
  );
}
