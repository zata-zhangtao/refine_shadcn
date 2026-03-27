import { Refine } from "@refinedev/core";
import routerProvider, { NavigateToResource } from "@refinedev/react-router";
import { useNotificationProvider, RefineThemes } from "@refinedev/antd";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { App as AntdApp, ConfigProvider } from "antd";
import { Route, Routes } from "react-router";

import { createAdminAccessControlProvider } from "@/domain/admin/access-control";
import { createAdminDataProvider } from "@/domain/admin/provider";
import { createAdminResources } from "@/domain/admin/resources";
import { AntdShell } from "@/antd-admin/layout/antd-shell";
import { AntdAutomationsPage } from "@/antd-admin/pages/automations-page";
import { AntdConversationsPage } from "@/antd-admin/pages/conversations-page";
import { AntdCustomersPage } from "@/antd-admin/pages/customers-page";
import { AntdDashboardPage } from "@/antd-admin/pages/dashboard-page";
import { AntdKnowledgePage } from "@/antd-admin/pages/knowledge-page";
import { AntdSettingsPage } from "@/antd-admin/pages/settings-page";
import { AntdTeamPage } from "@/antd-admin/pages/team-page";

const antdQueryClient = new QueryClient();
const antdDataProvider = createAdminDataProvider();
const antdAccessControlProvider = createAdminAccessControlProvider();
const antdResources = createAdminResources("/antd");

const antdTheme = {
  ...RefineThemes.Blue,
  token: {
    ...RefineThemes.Blue.token,
    borderRadius: 18,
    colorPrimary: "#1677ff",
    colorBgLayout: "#f5f7fb",
    fontFamily: '"Geist", "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
  },
  components: {
    ...RefineThemes.Blue.components,
    Card: {
      ...(RefineThemes.Blue.components?.Card ?? {}),
      borderRadiusLG: 24,
    },
    Button: {
      ...(RefineThemes.Blue.components?.Button ?? {}),
      controlHeight: 40,
    },
    Table: {
      ...(RefineThemes.Blue.components?.Table ?? {}),
      headerBg: "#f8fafc",
    },
  },
};

function AntdAdminRefine() {
  const notificationProvider = useNotificationProvider();

  return (
    <Refine
      routerProvider={routerProvider}
      dataProvider={antdDataProvider}
      accessControlProvider={antdAccessControlProvider}
      notificationProvider={notificationProvider}
      resources={antdResources.map(({ meta, ...resource }) => ({
        ...resource,
        meta: {
          label: meta.label,
        },
      }))}
      options={{
        syncWithLocation: true,
      }}
    >
      <Routes>
        <Route element={<AntdShell resources={antdResources} />}>
          <Route index element={<NavigateToResource resource="dashboard" />} />
          <Route path="dashboard" element={<AntdDashboardPage />} />
          <Route path="conversations" element={<AntdConversationsPage />} />
          <Route path="customers" element={<AntdCustomersPage />} />
          <Route path="knowledge" element={<AntdKnowledgePage />} />
          <Route path="automations" element={<AntdAutomationsPage />} />
          <Route path="team" element={<AntdTeamPage />} />
          <Route path="settings" element={<AntdSettingsPage />} />
        </Route>
        <Route path="*" element={<NavigateToResource resource="dashboard" />} />
      </Routes>
    </Refine>
  );
}

export function AntdAdminApp() {
  return (
    <QueryClientProvider client={antdQueryClient}>
      <ConfigProvider theme={antdTheme}>
        <AntdApp>
          <AntdAdminRefine />
        </AntdApp>
      </ConfigProvider>
    </QueryClientProvider>
  );
}
