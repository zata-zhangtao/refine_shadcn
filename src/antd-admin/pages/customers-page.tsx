import { DeleteOutlined, SearchOutlined } from "@ant-design/icons";
import { useCan, type CrudFilters } from "@refinedev/core";
import { useTable } from "@refinedev/antd";
import {
  Alert,
  Button,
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
  Tooltip,
  Typography,
} from "antd";
import { useState } from "react";

import { renderHealthTag } from "@/antd-admin/components/status-tags";
import { getFilterValue } from "@/antd-admin/lib/filters";
import { adminCollectionsSeed } from "@/domain/admin/data";
import { formatCompactCurrency, formatCurrency, formatDate } from "@/domain/admin/formatters";
import type { CustomerHealth, CustomerRecord, CustomerTier } from "@/domain/admin/types";

const { Title, Text } = Typography;

function buildCustomerFilters(query: string, health: "all" | CustomerHealth, tier: "all" | CustomerTier) {
  const nextFilters: CrudFilters = [];

  if (query.trim()) {
    nextFilters.push({ field: "search", operator: "contains", value: query.trim() });
  }

  if (health !== "all") {
    nextFilters.push({ field: "health", operator: "eq", value: health });
  }

  if (tier !== "all") {
    nextFilters.push({ field: "tier", operator: "eq", value: tier });
  }

  return nextFilters;
}

export function AntdCustomersPage() {
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerRecord | null>(null);
  const { data: customerDeleteAccess } = useCan({
    resource: "customers",
    action: "delete",
  });
  const { tableProps, filters, setFilters, setCurrentPage } = useTable<CustomerRecord>({
    resource: "customers",
    pagination: { pageSize: 8, mode: "server" },
    sorters: {
      initial: [{ field: "mrr", order: "desc" }],
    },
    syncWithLocation: true,
  });

  const query = String(getFilterValue(filters, "search") ?? "");
  const health = (getFilterValue(filters, "health") as "all" | CustomerHealth | undefined) ?? "all";
  const tier = (getFilterValue(filters, "tier") as "all" | CustomerTier | undefined) ?? "all";

  const updateFilters = (nextQuery: string, nextHealth: "all" | CustomerHealth, nextTier: "all" | CustomerTier) => {
    setCurrentPage(1);
    setFilters(buildCustomerFilters(nextQuery, nextHealth, nextTier), "replace");
  };

  return (
    <Space direction="vertical" size={16} style={{ display: "flex" }}>
      <Card>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} xl={15}>
            <Space direction="vertical" size={8}>
              <Title level={2} style={{ margin: 0 }}>
                Customer portfolio
              </Title>
              <Text type="secondary">
                Commercial health, renewal posture, and usage signals live in one portfolio view.
              </Text>
            </Space>
          </Col>
          <Col xs={24} xl={9}>
            <Space wrap style={{ justifyContent: "flex-end", width: "100%" }}>
              <Input
                allowClear
                prefix={<SearchOutlined />}
                placeholder="Search company, owner, or industry"
                value={query}
                onChange={(event) => updateFilters(event.target.value, health, tier)}
                style={{ width: 260 }}
              />
              <Select
                value={health}
                style={{ width: 160 }}
                onChange={(value) => updateFilters(query, value as "all" | CustomerHealth, tier)}
                options={[
                  { label: "All health", value: "all" },
                  { label: "Healthy", value: "healthy" },
                  { label: "Watch", value: "watch" },
                  { label: "Risk", value: "risk" },
                ]}
              />
              <Select
                value={tier}
                style={{ width: 160 }}
                onChange={(value) => updateFilters(query, health, value as "all" | CustomerTier)}
                options={[
                  { label: "All tiers", value: "all" },
                  { label: "Starter", value: "Starter" },
                  { label: "Growth", value: "Growth" },
                  { label: "Enterprise", value: "Enterprise" },
                  { label: "Strategic", value: "Strategic" },
                ]}
              />
              <Tooltip title={customerDeleteAccess?.can ? "Delete enabled" : customerDeleteAccess?.reason}>
                <Button danger disabled={!customerDeleteAccess?.can} icon={<DeleteOutlined />}>
                  Delete customer
                </Button>
              </Tooltip>
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Managed MRR"
              value={adminCollectionsSeed.customers.reduce((sum, customer) => sum + customer.mrr, 0)}
              formatter={(value) => formatCompactCurrency(Number(value))}
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="At-risk renewals"
              value={adminCollectionsSeed.customers.filter((customer) => customer.health === "risk").length}
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Average NRR"
              value={Math.round(
                adminCollectionsSeed.customers.reduce((sum, customer) => sum + customer.nrr, 0) /
                  adminCollectionsSeed.customers.length,
              )}
              suffix="%"
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Portfolio usage"
              value={Math.round(
                adminCollectionsSeed.customers.reduce((sum, customer) => sum + customer.usagePercent, 0) /
                  adminCollectionsSeed.customers.length,
              )}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      <Alert
        type="info"
        showIcon
        message="Customer deletion is intentionally blocked by the shared ACL provider."
        description="This page demonstrates how business policy stays in Refine while the enterprise UI stays in Ant Design."
      />

      <Card title="Portfolio accounts">
        <Table<CustomerRecord>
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
          scroll={{ x: 1240 }}
          onRow={(record) => ({
            onClick: () => setSelectedCustomer(record),
          })}
          columns={[
            {
              title: "Company",
              key: "company",
              fixed: "left",
              width: 220,
              render: (_, record) => (
                <Space direction="vertical" size={0}>
                  <Text strong>{record.company}</Text>
                  <Text type="secondary">{record.industry}</Text>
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
              title: "Tier",
              dataIndex: "tier",
              key: "tier",
              width: 120,
            },
            {
              title: "Health",
              dataIndex: "health",
              key: "health",
              width: 120,
              render: (value: CustomerHealth) => renderHealthTag(value),
            },
            {
              title: "MRR",
              dataIndex: "mrr",
              key: "mrr",
              width: 120,
              align: "right",
              render: (value: number) => formatCurrency(value),
            },
            {
              title: "Usage",
              dataIndex: "usagePercent",
              key: "usagePercent",
              width: 180,
              render: (value: number) => <Progress percent={value} size="small" />,
            },
            {
              title: "Renewal",
              dataIndex: "renewalDate",
              key: "renewalDate",
              width: 140,
              render: (value: string) => formatDate(value),
            },
            {
              title: "Open conv.",
              dataIndex: "openConversations",
              key: "openConversations",
              width: 120,
              align: "right",
            },
            {
              title: "NRR",
              dataIndex: "nrr",
              key: "nrr",
              width: 120,
              align: "right",
              render: (value: number) => `${value}%`,
            },
          ]}
        />
      </Card>

      <Drawer
        title={selectedCustomer?.company}
        open={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        width={520}
      >
        {selectedCustomer ? (
          <Space direction="vertical" size={16} style={{ display: "flex" }}>
            <Descriptions
              bordered
              column={1}
              items={[
                { key: "owner", label: "Owner", children: selectedCustomer.owner },
                { key: "region", label: "Region", children: selectedCustomer.region },
                { key: "tier", label: "Tier", children: selectedCustomer.tier },
                { key: "stage", label: "Stage", children: selectedCustomer.onboardingStage },
                { key: "health", label: "Health", children: renderHealthTag(selectedCustomer.health) },
                { key: "renewal", label: "Renewal", children: formatDate(selectedCustomer.renewalDate) },
              ]}
            />
            <Card size="small" title="Commercial posture">
              <Descriptions
                column={1}
                items={[
                  { key: "mrr", label: "MRR", children: formatCurrency(selectedCustomer.mrr) },
                  { key: "seats", label: "Seats", children: selectedCustomer.seats },
                  { key: "usage", label: "Usage", children: `${selectedCustomer.usagePercent}%` },
                  { key: "nrr", label: "NRR", children: `${selectedCustomer.nrr}%` },
                  { key: "open", label: "Open conversations", children: selectedCustomer.openConversations },
                ]}
              />
            </Card>
          </Space>
        ) : null}
      </Drawer>
    </Space>
  );
}
