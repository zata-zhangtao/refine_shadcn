import { BellOutlined, MenuFoldOutlined, MenuUnfoldOutlined, SearchOutlined, SwapOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Avatar, Badge, Breadcrumb, Button, Card, Input, Layout, Menu, Space, Typography, theme } from "antd";
import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";

type ResourceItem = {
  name: string;
  list: string;
  meta: {
    label: string;
    section: string;
    icon: React.ComponentType<{ className?: string }>;
  };
};

type AntdShellProps = {
  resources: readonly ResourceItem[];
};

const { Header, Sider, Content } = Layout;
const { Text, Title } = Typography;

const routeDescriptions: Record<string, string> = {
  dashboard: "Enterprise-wide operating picture for revenue, customer pressure, and workflow health.",
  conversations: "High-density queue view for triage, SLA control, and escalation handling.",
  customers: "Portfolio management with commercial context, health signals, and renewal risk.",
  knowledge: "Editorial operations surface for articles, locales, and workflow coverage.",
  automations: "Reliability workspace for operational playbooks and queue-linked automations.",
  team: "Roster, utilization, and frontline performance monitoring across support operations.",
  settings: "Routing, governance, policy defaults, and incident posture for the command center.",
};

export function AntdShell({ resources }: AntdShellProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { token } = theme.useToken();
  const [collapsed, setCollapsed] = useState(false);

  const currentSlug = location.pathname.split("/").filter(Boolean).at(-1) ?? "dashboard";
  const currentResource = resources.find((resource) => resource.list.endsWith(`/${currentSlug}`)) ?? resources[0];

  const groupedResources = resources.reduce<Record<string, ResourceItem[]>>((groups, resource) => {
    groups[resource.meta.section] = groups[resource.meta.section] ?? [];
    groups[resource.meta.section].push(resource);
    return groups;
  }, {});

  const menuItems: MenuProps["items"] = Object.entries(groupedResources).map(([section, sectionResources]) => ({
    type: "group",
    label: section,
    children: sectionResources.map((resource) => {
      const Icon = resource.meta.icon;

      return {
        key: resource.list,
        icon: <Icon className="h-4 w-4" />,
        label: resource.meta.label,
      };
    }),
  }));

  return (
    <Layout
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, rgba(22,119,255,0.18), transparent 24%), linear-gradient(180deg, #f5f7fb 0%, #edf2ff 100%)",
      }}
    >
      <Sider
        breakpoint="lg"
        collapsed={collapsed}
        collapsedWidth={0}
        onCollapse={(value) => setCollapsed(value)}
        style={{
          background: "#0f172a",
          borderRight: "1px solid rgba(255,255,255,0.08)",
          overflow: "auto",
          position: "sticky",
          top: 0,
          insetInlineStart: 0,
          height: "100vh",
        }}
        width={280}
        trigger={null}
      >
        <div style={{ display: "grid", gap: 20, padding: 20 }}>
          <div>
            <Badge count="AntD" color="#1677ff" />
            <Title level={3} style={{ color: "white", marginBottom: 6, marginTop: 12 }}>
              Atlas Enterprise Ops
            </Title>
            <Text style={{ color: "rgba(226,232,240,0.8)", display: "block", lineHeight: 1.7 }}>
              A denser, convention-friendly operations console built on Refine and Ant Design.
            </Text>
          </div>

          <Menu
            mode="inline"
            items={menuItems}
            selectedKeys={[currentResource?.list ?? "/antd/dashboard"]}
            onClick={({ key }) => navigate(String(key))}
            style={{
              background: "transparent",
              color: "rgba(255,255,255,0.88)",
              borderInlineEnd: "none",
            }}
            theme="dark"
          />

          <Card
            style={{
              background: "rgba(255,255,255,0.06)",
              borderColor: "rgba(255,255,255,0.08)",
              color: "white",
            }}
            styles={{ body: { padding: 16 } }}
          >
            <Space direction="vertical" size={10}>
              <Text strong style={{ color: "white" }}>
                Enterprise defaults
              </Text>
              <Text style={{ color: "rgba(226,232,240,0.82)" }}>
                Fast CRUD ergonomics, strong table density, and predictable enterprise layout primitives.
              </Text>
              <Text style={{ color: "rgba(226,232,240,0.82)" }}>
                This suite uses the same Refine resources and provider contract as the shadcn version.
              </Text>
            </Space>
          </Card>
        </div>
      </Sider>

      <Layout style={{ background: "transparent" }}>
        <Header
          style={{
            background: "rgba(255,255,255,0.72)",
            backdropFilter: "blur(14px)",
            borderBottom: `1px solid ${token.colorBorderSecondary}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            padding: "0 20px",
            position: "sticky",
            top: 0,
            zIndex: 10,
          }}
        >
          <Space size={16} style={{ minWidth: 0 }}>
            <Button
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed((value) => !value)}
            />
            <div style={{ minWidth: 0 }}>
              <Breadcrumb
                items={[
                  { title: "Ant Design suite" },
                  { title: currentResource?.meta.label ?? "Dashboard" },
                ]}
              />
              <Title level={3} style={{ margin: "6px 0 0" }}>
                {currentResource?.meta.label ?? "Dashboard"}
              </Title>
              <Text type="secondary">{routeDescriptions[currentSlug]}</Text>
            </div>
          </Space>

          <Space size={12} wrap>
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder="Search the enterprise surface"
              style={{ width: 280, maxWidth: "100%" }}
            />
            <Button icon={<SwapOutlined />}>
              <Link to="/shadcn/dashboard">Switch To shadcn</Link>
            </Button>
            <Badge count={3} size="small">
              <Button icon={<BellOutlined />} />
            </Badge>
            <Space size={12}>
              <Avatar style={{ background: "#1677ff" }}>AO</Avatar>
              <div style={{ lineHeight: 1.2 }}>
                <Text strong style={{ display: "block" }}>
                  Atlas Ops Admin
                </Text>
                <Text type="secondary">Enterprise workspace owner</Text>
              </div>
            </Space>
          </Space>
        </Header>

        <Content style={{ padding: 20 }}>
          <div
            style={{
              margin: "0 auto",
              maxWidth: 1480,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
