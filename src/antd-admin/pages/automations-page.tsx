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

import { renderAutomationStatusTag } from "@/antd-admin/components/status-tags";
import { getFilterValue } from "@/antd-admin/lib/filters";
import { adminCollectionsSeed } from "@/domain/admin/data";
import { formatDateTime } from "@/domain/admin/formatters";
import type { AutomationRecord, AutomationStatus } from "@/domain/admin/types";

const { Title, Text } = Typography;

function buildAutomationFilters(query: string, status: "all" | AutomationStatus) {
  const nextFilters: CrudFilters = [];

  if (query.trim()) {
    nextFilters.push({ field: "search", operator: "contains", value: query.trim() });
  }

  if (status !== "all") {
    nextFilters.push({ field: "status", operator: "eq", value: status });
  }

  return nextFilters;
}

export function AntdAutomationsPage() {
  const [selectedAutomation, setSelectedAutomation] = useState<AutomationRecord | null>(null);
  const { tableProps, filters, setFilters, setCurrentPage } = useTable<AutomationRecord>({
    resource: "automations",
    pagination: { pageSize: 8, mode: "server" },
    sorters: {
      initial: [{ field: "successRate", order: "desc" }],
    },
    syncWithLocation: true,
  });

  const query = String(getFilterValue(filters, "search") ?? "");
  const status = (getFilterValue(filters, "status") as "all" | AutomationStatus | undefined) ?? "all";

  const updateFilters = (nextQuery: string, nextStatus: "all" | AutomationStatus) => {
    setCurrentPage(1);
    setFilters(buildAutomationFilters(nextQuery, nextStatus), "replace");
  };

  return (
    <Space direction="vertical" size={16} style={{ display: "flex" }}>
      <Card>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} xl={14}>
            <Space direction="vertical" size={8}>
              <Title level={2} style={{ margin: 0 }}>
                Automation control tower
              </Title>
              <Text type="secondary">
                Track playbook reliability, queue linkage, and time saved across the operations estate.
              </Text>
            </Space>
          </Col>
          <Col xs={24} xl={10}>
            <Space wrap style={{ justifyContent: "flex-end", width: "100%" }}>
              <Input
                allowClear
                prefix={<SearchOutlined />}
                placeholder="Search workflow, trigger, or owner"
                value={query}
                onChange={(event) => updateFilters(event.target.value, status)}
                style={{ width: 280 }}
              />
              <Select
                value={status}
                style={{ width: 160 }}
                onChange={(value) => updateFilters(query, value as "all" | AutomationStatus)}
                options={[
                  { label: "All statuses", value: "all" },
                  { label: "Healthy", value: "healthy" },
                  { label: "Warning", value: "warning" },
                  { label: "Paused", value: "paused" },
                ]}
              />
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic title="Active workflows" value={adminCollectionsSeed.automations.length} />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Average success"
              value={Math.round(
                (adminCollectionsSeed.automations.reduce((sum, automation) => sum + automation.successRate, 0) /
                  adminCollectionsSeed.automations.length) *
                  100,
              )}
              suffix="%"
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Monthly runs"
              value={adminCollectionsSeed.automations.reduce((sum, automation) => sum + automation.monthlyRuns, 0)}
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Saved hours"
              value={adminCollectionsSeed.automations.reduce((sum, automation) => sum + automation.savedHours, 0)}
              suffix="h"
            />
          </Card>
        </Col>
      </Row>

      <Card title="Workflow reliability">
        <Table<AutomationRecord>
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
          scroll={{ x: 1120 }}
          onRow={(record) => ({
            onClick: () => setSelectedAutomation(record),
          })}
          columns={[
            {
              title: "Workflow",
              key: "name",
              width: 260,
              render: (_, record) => (
                <Space direction="vertical" size={0}>
                  <Text strong>{record.name}</Text>
                  <Text type="secondary">{record.trigger}</Text>
                </Space>
              ),
            },
            {
              title: "Owner",
              dataIndex: "owner",
              key: "owner",
              width: 140,
            },
            {
              title: "Status",
              dataIndex: "status",
              key: "status",
              width: 120,
              render: (value: AutomationStatus) => renderAutomationStatusTag(value),
            },
            {
              title: "Success rate",
              dataIndex: "successRate",
              key: "successRate",
              width: 220,
              render: (value: number) => <Progress percent={Math.round(value * 100)} size="small" />,
            },
            {
              title: "Monthly runs",
              dataIndex: "monthlyRuns",
              key: "monthlyRuns",
              width: 120,
              align: "right",
            },
            {
              title: "Saved hours",
              dataIndex: "savedHours",
              key: "savedHours",
              width: 120,
              align: "right",
            },
            {
              title: "Linked queue",
              dataIndex: "linkedQueue",
              key: "linkedQueue",
              width: 180,
            },
            {
              title: "Last run",
              dataIndex: "lastRun",
              key: "lastRun",
              width: 160,
              render: (value: string) => formatDateTime(value),
            },
          ]}
        />
      </Card>

      <Drawer
        title={selectedAutomation?.name}
        open={Boolean(selectedAutomation)}
        onClose={() => setSelectedAutomation(null)}
        width={520}
      >
        {selectedAutomation ? (
          <Space direction="vertical" size={16} style={{ display: "flex" }}>
            <Descriptions
              bordered
              column={1}
              items={[
                { key: "trigger", label: "Trigger", children: selectedAutomation.trigger },
                { key: "owner", label: "Owner", children: selectedAutomation.owner },
                { key: "status", label: "Status", children: renderAutomationStatusTag(selectedAutomation.status) },
                { key: "queue", label: "Linked queue", children: selectedAutomation.linkedQueue },
                { key: "runs", label: "Monthly runs", children: selectedAutomation.monthlyRuns },
                { key: "saved", label: "Saved hours", children: `${selectedAutomation.savedHours}h` },
                { key: "last", label: "Last run", children: formatDateTime(selectedAutomation.lastRun) },
              ]}
            />
            <Card size="small" title="Reliability">
              <Progress percent={Math.round(selectedAutomation.successRate * 100)} />
            </Card>
          </Space>
        ) : null}
      </Drawer>
    </Space>
  );
}
