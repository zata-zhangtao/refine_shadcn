import { Refine } from "@refinedev/core";
import routerProvider, { NavigateToResource } from "@refinedev/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router";

import { AppShell } from "@/components/layout/app-shell";
import { ChatHistoryListPage } from "@/pages/chat-history";
import { DashboardPage } from "@/pages/dashboard";
import { accessControlProvider } from "@/providers/access-control";
import { dataProvider } from "@/providers/data-provider";
import { resources } from "@/resources";

const queryClient = new QueryClient();

export function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Refine
          routerProvider={routerProvider}
          dataProvider={dataProvider}
          accessControlProvider={accessControlProvider}
          resources={resources.map(({ meta, ...resource }) => ({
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
            <Route element={<AppShell />}>
              <Route index element={<DashboardPage />} />
              <Route path="chat-history" element={<ChatHistoryListPage />} />
            </Route>
            <Route path="*" element={<NavigateToResource resource="dashboard" />} />
          </Routes>
        </Refine>
      </QueryClientProvider>
    </BrowserRouter>
  );
}
