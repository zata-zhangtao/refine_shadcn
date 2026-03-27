import { Refine } from "@refinedev/core";
import routerProvider, { NavigateToResource } from "@refinedev/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes } from "react-router";

import { createAdminAccessControlProvider } from "@/domain/admin/access-control";
import { createAdminDataProvider } from "@/domain/admin/provider";
import { createAdminResources } from "@/domain/admin/resources";
import { ShadcnShell } from "@/shadcn-admin/layout/shadcn-shell";
import { ShadcnAutomationsPage } from "@/shadcn-admin/pages/automations-page";
import { ShadcnConversationsPage } from "@/shadcn-admin/pages/conversations-page";
import { ShadcnCustomersPage } from "@/shadcn-admin/pages/customers-page";
import { ShadcnDashboardPage } from "@/shadcn-admin/pages/dashboard-page";
import { ShadcnKnowledgePage } from "@/shadcn-admin/pages/knowledge-page";
import { ShadcnSettingsPage } from "@/shadcn-admin/pages/settings-page";
import { ShadcnTeamPage } from "@/shadcn-admin/pages/team-page";

const shadcnQueryClient = new QueryClient();
const shadcnDataProvider = createAdminDataProvider();
const shadcnAccessControlProvider = createAdminAccessControlProvider();
const shadcnResources = createAdminResources("/shadcn");

export function ShadcnAdminApp() {
  return (
    <QueryClientProvider client={shadcnQueryClient}>
      <Refine
        routerProvider={routerProvider}
        dataProvider={shadcnDataProvider}
        accessControlProvider={shadcnAccessControlProvider}
        resources={shadcnResources.map(({ meta, ...resource }) => ({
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
          <Route element={<ShadcnShell resources={shadcnResources} />}>
            <Route index element={<NavigateToResource resource="dashboard" />} />
            <Route path="dashboard" element={<ShadcnDashboardPage />} />
            <Route path="conversations" element={<ShadcnConversationsPage />} />
            <Route path="customers" element={<ShadcnCustomersPage />} />
            <Route path="knowledge" element={<ShadcnKnowledgePage />} />
            <Route path="automations" element={<ShadcnAutomationsPage />} />
            <Route path="team" element={<ShadcnTeamPage />} />
            <Route path="settings" element={<ShadcnSettingsPage />} />
          </Route>
          <Route path="*" element={<NavigateToResource resource="dashboard" />} />
        </Routes>
      </Refine>
    </QueryClientProvider>
  );
}
