import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

const LandingPage = lazy(async () => {
  const module = await import("@/pages/home/landing-page");

  return { default: module.LandingPage };
});

const ShadcnAdminApp = lazy(async () => {
  const module = await import("@/shadcn-admin/app");

  return { default: module.ShadcnAdminApp };
});

const AntdAdminApp = lazy(async () => {
  const module = await import("@/antd-admin/app");

  return { default: module.AntdAdminApp };
});

export function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div
            style={{
              minHeight: "100vh",
              display: "grid",
              placeItems: "center",
              padding: "24px",
              textAlign: "center",
            }}
          >
            Loading workspace...
          </div>
        }
      >
        <Routes>
          <Route index element={<LandingPage />} />
          <Route path="/shadcn/*" element={<ShadcnAdminApp />} />
          <Route path="/antd/*" element={<AntdAdminApp />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
