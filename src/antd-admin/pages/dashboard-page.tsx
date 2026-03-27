import {
  AlertOutlined,
  BranchesOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  RiseOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import {
  Alert,
  Card,
  Col,
  List,
  Progress,
  Row,
  Space,
  Statistic,
  Table,
  Timeline,
  Typography,
} from "antd";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { renderHealthTag, renderSeverityTag, renderTeamStatusTag } from "@/antd-admin/components/status-tags";
import { adminCollectionsSeed } from "@/domain/admin/data";
import { formatCompactCurrency, formatCurrency, formatDate } from "@/domain/admin/formatters";
import { createDashboardMetrics, createTeamHighlights } from "@/domain/admin/metrics";

const { Title, Text } = Typography;

const metrics = createDashboardMetrics(adminCollectionsSeed);
const teamHighlights = createTeamHighlights(adminCollectionsSeed.team);
const totalSavedHours = adminCollectionsSeed.automations.reduce((sum, automation) => sum + automation.savedHours, 0);
const avgAutomationSuccess =
  adminCollectionsSeed.automations.reduce((sum, automation) => sum + automation.successRate, 0) /
  adminCollectionsSeed.automations.length;

export function AntdDashboardPage() {
  return (
    <Space direction="vertical" size={16} style={{ display: "flex" }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} xl={11}>
          <Card
            bordered={false}
            style={{
              background:
                "radial-gradient(circle at top left, rgba(255,255,255,0.18), transparent 28%), linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)",
              color: "white",
              minHeight: 228,
            }}
            styles={{ body: { display: "grid", gap: 24, padding: 28 } }}
          >
            <div>
              <Text style={{ color: "rgba(255,255,255,0.72)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                Enterprise pulse
              </Text>
              <Title level={2} style={{ color: "white", marginBottom: 8, marginTop: 10 }}>
                Revenue remains healthy, but renewal pressure is stacking on escalated accounts.
              </Title>
              <Text style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.8 }}>
                The same backend contract is powering both suites. Here the emphasis is density, operational scanning,
                and enterprise workflow clarity.
              </Text>
            </div>
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Statistic title={<span style={{ color: "rgba(255,255,255,0.72)" }}>Managed MRR</span>} value={formatCompactCurrency(adminCollectionsSeed.customers.reduce((sum, customer) => sum + customer.mrr, 0))} valueStyle={{ color: "white" }} />
              </Col>
              <Col span={12}>
                <Statistic title={<span style={{ color: "rgba(255,255,255,0.72)" }}>Workflow hours saved</span>} value={totalSavedHours} suffix="h" valueStyle={{ color: "white" }} />
              </Col>
            </Row>
          </Card>
        </Col>

        <Col xs={24} xl={13}>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12}>
              <Card>
                <Statistic
                  title="Expansion MRR"
                  value={74000}
                  formatter={(value) => formatCurrency(Number(value))}
                  prefix={<DollarOutlined />}
                />
                <Text type="secondary">Commercial momentum from managed accounts this quarter.</Text>
              </Card>
            </Col>
            <Col xs={24} sm={12}>
              <Card>
                <Statistic
                  title="Escalations live"
                  value={adminCollectionsSeed.conversations.filter((item) => item.status === "escalated").length}
                  prefix={<AlertOutlined />}
                />
                <Text type="secondary">Threads currently routed into high-touch specialist lanes.</Text>
              </Card>
            </Col>
            <Col xs={24} sm={12}>
              <Card>
                <Statistic
                  title="Automation coverage"
                  value={Math.round(avgAutomationSuccess * 100)}
                  suffix="%"
                  prefix={<BranchesOutlined />}
                />
                <Text type="secondary">Average success rate across active workflow automations.</Text>
              </Card>
            </Col>
            <Col xs={24} sm={12}>
              <Card>
                <Statistic
                  title="Roster online"
                  value={adminCollectionsSeed.team.filter((member) => member.status === "online").length}
                  suffix={`/ ${adminCollectionsSeed.team.length}`}
                  prefix={<TeamOutlined />}
                />
                <Text type="secondary">Operators currently available for active queue coverage.</Text>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={14}>
          <Card title="Expansion vs renewals trend" extra={<Text type="secondary">6 months</Text>}>
            <div style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.revenueTrend}>
                  <defs>
                    <linearGradient id="antdRevenueFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#1677ff" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1677ff" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip />
                  <Area type="monotone" dataKey="expansionMrr" stroke="#1677ff" fill="url(#antdRevenueFill)" strokeWidth={2} />
                  <Area type="monotone" dataKey="renewals" stroke="#0f172a" fillOpacity={0} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col xs={24} xl={10}>
          <Card title="Queue concentration" extra={<Text type="secondary">Active vs escalated</Text>}>
            <div style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics.queueLoad}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="queue" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip />
                  <Bar dataKey="active" fill="#0f172a" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="escalated" fill="#1677ff" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={9}>
          <Card title="Executive alerts">
            <Space direction="vertical" size={12} style={{ display: "flex" }}>
              {metrics.alerts.map((alert) => (
                <Alert
                  key={alert.id}
                  type={alert.severity === "critical" ? "error" : alert.severity === "warning" ? "warning" : "info"}
                  showIcon
                  message={
                    <Space size={8}>
                      <span>{alert.title}</span>
                      {renderSeverityTag(alert.severity)}
                    </Space>
                  }
                  description={alert.description}
                />
              ))}
            </Space>
          </Card>
        </Col>

        <Col xs={24} xl={8}>
          <Card title="Recent operating activity">
            <Timeline
              items={metrics.activity.map((activity) => ({
                color:
                  activity.tone === "critical"
                    ? "red"
                    : activity.tone === "warning"
                      ? "orange"
                      : activity.tone === "positive"
                        ? "green"
                        : "blue",
                children: (
                  <Space direction="vertical" size={2}>
                    <Text strong>{activity.title}</Text>
                    <Text type="secondary">{activity.detail}</Text>
                    <Text type="secondary">{activity.time}</Text>
                  </Space>
                ),
              }))}
            />
          </Card>
        </Col>

        <Col xs={24} xl={7}>
          <Card title="Team operating readout">
            <List
              dataSource={teamHighlights}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta title={item.label} description={item.value} />
                </List.Item>
              )}
            />
            <Card type="inner" title="Top operators" style={{ marginTop: 12 }}>
              <List
                dataSource={metrics.topOperators}
                renderItem={(member) => (
                  <List.Item>
                    <List.Item.Meta title={member.name} description={`${member.role} · ${member.queue}`} />
                    <Space direction="vertical" size={2} style={{ alignItems: "flex-end" }}>
                      {renderTeamStatusTag(member.status)}
                      <Text type="secondary">{member.csat}% CSAT</Text>
                    </Space>
                  </List.Item>
                )}
              />
            </Card>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={13}>
          <Card title="At-risk accounts">
            <Table
              dataSource={metrics.atRiskCustomers}
              pagination={false}
              rowKey="id"
              size="small"
              columns={[
                {
                  title: "Company",
                  dataIndex: "company",
                  key: "company",
                },
                {
                  title: "Owner",
                  dataIndex: "owner",
                  key: "owner",
                },
                {
                  title: "Health",
                  key: "health",
                  render: (_, record) => renderHealthTag(record.health),
                },
                {
                  title: "MRR",
                  dataIndex: "mrr",
                  key: "mrr",
                  align: "right",
                  render: (value: number) => formatCurrency(value),
                },
                {
                  title: "Renewal",
                  dataIndex: "renewalDate",
                  key: "renewalDate",
                  render: (value: string) => formatDate(value),
                },
              ]}
            />
          </Card>
        </Col>

        <Col xs={24} xl={11}>
          <Card title="Automation coverage by workflow">
            <List
              dataSource={adminCollectionsSeed.automations}
              renderItem={(automation) => (
                <List.Item>
                  <List.Item.Meta
                    title={automation.name}
                    description={`${automation.owner} · ${automation.linkedQueue}`}
                  />
                  <div style={{ minWidth: 180 }}>
                    <Progress percent={Math.round(automation.successRate * 100)} size="small" />
                  </div>
                </List.Item>
              )}
            />
            <Card type="inner" title="Leadership note" style={{ marginTop: 12 }}>
              <Space direction="vertical" size={8}>
                <Text>
                  The warning workflows are attached to teams already carrying elevated reactive load.
                </Text>
                <Text type="secondary">
                  In production, this is where live provider data would replace the seed dataset and feed incident
                  reviews.
                </Text>
              </Space>
            </Card>
          </Card>
        </Col>
      </Row>
    </Space>
  );
}
