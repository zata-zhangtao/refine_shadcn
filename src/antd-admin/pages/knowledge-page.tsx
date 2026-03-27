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
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tooltip,
  Typography,
} from "antd";
import { useState } from "react";

import { renderKnowledgeStatusTag } from "@/antd-admin/components/status-tags";
import { getFilterValue } from "@/antd-admin/lib/filters";
import { adminCollectionsSeed } from "@/domain/admin/data";
import { formatDate } from "@/domain/admin/formatters";
import type { KnowledgeRecord, KnowledgeStatus } from "@/domain/admin/types";

const { Title, Text } = Typography;

function buildKnowledgeFilters(query: string, status: "all" | KnowledgeStatus, locale: "all" | string) {
  const nextFilters: CrudFilters = [];

  if (query.trim()) {
    nextFilters.push({ field: "search", operator: "contains", value: query.trim() });
  }

  if (status !== "all") {
    nextFilters.push({ field: "status", operator: "eq", value: status });
  }

  if (locale !== "all") {
    nextFilters.push({ field: "locale", operator: "eq", value: locale });
  }

  return nextFilters;
}

export function AntdKnowledgePage() {
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeRecord | null>(null);
  const { data: knowledgeDeleteAccess } = useCan({
    resource: "knowledge",
    action: "delete",
  });
  const { tableProps, filters, setFilters, setCurrentPage } = useTable<KnowledgeRecord>({
    resource: "knowledge",
    pagination: { pageSize: 8, mode: "server" },
    sorters: {
      initial: [{ field: "updatedAt", order: "desc" }],
    },
    syncWithLocation: true,
  });

  const query = String(getFilterValue(filters, "search") ?? "");
  const status = (getFilterValue(filters, "status") as "all" | KnowledgeStatus | undefined) ?? "all";
  const locale = (getFilterValue(filters, "locale") as "all" | string | undefined) ?? "all";

  const updateFilters = (nextQuery: string, nextStatus: "all" | KnowledgeStatus, nextLocale: "all" | string) => {
    setCurrentPage(1);
    setFilters(buildKnowledgeFilters(nextQuery, nextStatus, nextLocale), "replace");
  };

  return (
    <Space direction="vertical" size={16} style={{ display: "flex" }}>
      <Card>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} xl={14}>
            <Space direction="vertical" size={8}>
              <Title level={2} style={{ margin: 0 }}>
                Knowledge operations
              </Title>
              <Text type="secondary">
                Editorial throughput, article quality, and workflow linkage live together in this control surface.
              </Text>
            </Space>
          </Col>
          <Col xs={24} xl={10}>
            <Space wrap style={{ justifyContent: "flex-end", width: "100%" }}>
              <Input
                allowClear
                prefix={<SearchOutlined />}
                placeholder="Search article, category, or owner"
                value={query}
                onChange={(event) => updateFilters(event.target.value, status, locale)}
                style={{ width: 260 }}
              />
              <Select
                value={status}
                style={{ width: 160 }}
                onChange={(value) => updateFilters(query, value as "all" | KnowledgeStatus, locale)}
                options={[
                  { label: "All statuses", value: "all" },
                  { label: "Published", value: "published" },
                  { label: "Draft", value: "draft" },
                  { label: "Review", value: "review" },
                ]}
              />
              <Select
                value={locale}
                style={{ width: 140 }}
                onChange={(value) => updateFilters(query, status, value)}
                options={[
                  { label: "All locales", value: "all" },
                  { label: "en-US", value: "en-US" },
                  { label: "zh-CN", value: "zh-CN" },
                  { label: "ja-JP", value: "ja-JP" },
                ]}
              />
              <Tooltip title={knowledgeDeleteAccess?.can ? "Delete enabled" : knowledgeDeleteAccess?.reason}>
                <Button danger disabled={!knowledgeDeleteAccess?.can} icon={<DeleteOutlined />}>
                  Delete article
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
              title="Published"
              value={adminCollectionsSeed.knowledge.filter((article) => article.status === "published").length}
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="In review"
              value={adminCollectionsSeed.knowledge.filter((article) => article.status === "review").length}
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Helpful rate"
              value={Math.round(
                adminCollectionsSeed.knowledge.reduce((sum, article) => sum + article.helpfulRate, 0) /
                  adminCollectionsSeed.knowledge.length,
              )}
              suffix="%"
            />
          </Card>
        </Col>
        <Col xs={24} md={12} xl={6}>
          <Card>
            <Statistic
              title="Total views"
              value={adminCollectionsSeed.knowledge.reduce((sum, article) => sum + article.views, 0)}
            />
          </Card>
        </Col>
      </Row>

      <Alert
        type="warning"
        showIcon
        message="Knowledge deletion is locked by the shared Refine ACL provider."
        description="The UI communicates the restriction, but the actual policy still lives in the shared logic layer."
      />

      <Card title="Article library">
        <Table<KnowledgeRecord>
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
          scroll={{ x: 1080 }}
          onRow={(record) => ({
            onClick: () => setSelectedArticle(record),
          })}
          columns={[
            {
              title: "Title",
              key: "title",
              width: 320,
              render: (_, record) => (
                <Space direction="vertical" size={0}>
                  <Text strong>{record.title}</Text>
                  <Text type="secondary">{record.category}</Text>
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
              title: "Locale",
              dataIndex: "locale",
              key: "locale",
              width: 120,
            },
            {
              title: "Status",
              dataIndex: "status",
              key: "status",
              width: 120,
              render: (value: KnowledgeStatus) => renderKnowledgeStatusTag(value),
            },
            {
              title: "Views",
              dataIndex: "views",
              key: "views",
              width: 120,
              align: "right",
            },
            {
              title: "Helpful rate",
              dataIndex: "helpfulRate",
              key: "helpfulRate",
              width: 140,
              align: "right",
              render: (value: number) => `${Math.round(value * 100)}%`,
            },
            {
              title: "Linked automation",
              dataIndex: "linkedAutomation",
              key: "linkedAutomation",
              width: 180,
            },
            {
              title: "Updated",
              dataIndex: "updatedAt",
              key: "updatedAt",
              width: 140,
              render: (value: string) => formatDate(value),
            },
          ]}
        />
      </Card>

      <Drawer
        title={selectedArticle?.title}
        open={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
        width={520}
      >
        {selectedArticle ? (
          <Descriptions
            bordered
            column={1}
            items={[
              { key: "category", label: "Category", children: selectedArticle.category },
              { key: "owner", label: "Owner", children: selectedArticle.owner },
              { key: "locale", label: "Locale", children: selectedArticle.locale },
              { key: "status", label: "Status", children: renderKnowledgeStatusTag(selectedArticle.status) },
              { key: "views", label: "Views", children: selectedArticle.views },
              {
                key: "helpful",
                label: "Helpful rate",
                children: `${Math.round(selectedArticle.helpfulRate * 100)}%`,
              },
              { key: "automation", label: "Linked automation", children: selectedArticle.linkedAutomation },
              { key: "updated", label: "Updated", children: formatDate(selectedArticle.updatedAt) },
            ]}
          />
        ) : null}
      </Drawer>
    </Space>
  );
}
