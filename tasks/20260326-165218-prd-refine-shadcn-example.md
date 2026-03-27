# PRD: Refine Dual Admin Showcase

## 1. Introduction & Goals

This task now delivers a dual-suite admin showcase in a single repository:

- A premium `Refine + shadcn/ui` admin surface with local-source UI ownership.
- A dense `Refine + Ant Design` admin surface using official `@refinedev/antd` integration.
- One shared mock business domain so both suites operate against the same backend contract.

The result is no longer a small scaffold. It is a runnable comparison project that demonstrates how Refine can stay responsible for resources, provider wiring, filters, pagination, and ACL while the UI stack changes completely.

### Measurable Objectives

- Provide one runnable Vite + React + TypeScript project with two admin suites.
- Keep shared business logic under a common domain module instead of duplicating providers.
- Deliver multiple real pages per suite, not a one-page demo.
- Verify the final implementation with a successful production build.

## 2. Implementation Guide

### Core Architecture

The application boots from `src/app.tsx` and lazy-loads three route branches:

- `/` -> landing page
- `/shadcn/*` -> shadcn admin suite
- `/antd/*` -> Ant Design admin suite

Each suite mounts its own `Refine` instance, but both are wired to the same patterns:

- `createAdminResources(prefix)` for resource definitions
- `createAdminDataProvider()` for the in-memory mock backend
- `createAdminAccessControlProvider()` for policy rules

### Shared Business Domain

The central domain lives in `src/domain/admin/` and models a realistic operations middle-office:

- `conversations`
- `customers`
- `knowledge`
- `automations`
- `team`

It also provides:

- dashboard metrics and derived summaries
- formatting helpers
- ACL rules
- seed datasets

### UI Strategy

#### shadcn suite

The shadcn suite uses official CLI-generated components under `src/components/ui/` and assembles them into a more product-led workspace:

- custom shell
- expressive dashboard
- filtered tables
- detail dialogs
- settings workspace

#### Ant Design suite

The Ant Design suite uses `antd` and `@refinedev/antd` for a more conventional enterprise operations feel:

- left-nav enterprise shell
- high-density tables
- drawer-based detail inspection
- form-driven settings
- shared Refine table state via `useTable`

### Affected Files

- `README.md`
- `vite.config.ts`
- `src/app.tsx`
- `src/main.tsx`
- `src/pages/home/landing-page.tsx`
- `src/domain/admin/types.ts`
- `src/domain/admin/data.ts`
- `src/domain/admin/provider.ts`
- `src/domain/admin/access-control.ts`
- `src/domain/admin/resources.ts`
- `src/domain/admin/metrics.ts`
- `src/domain/admin/formatters.ts`
- `src/shadcn-admin/app.tsx`
- `src/shadcn-admin/layout/shadcn-shell.tsx`
- `src/shadcn-admin/components/*`
- `src/shadcn-admin/pages/*`
- `src/antd-admin/app.tsx`
- `src/antd-admin/layout/antd-shell.tsx`
- `src/antd-admin/components/status-tags.tsx`
- `src/antd-admin/lib/filters.ts`
- `src/antd-admin/pages/*`
- `src/components/ui/*.tsx`

### 2.1 Change Matrix

| Change Target | Previous State | Delivered State | How It Was Implemented | Affected Files |
|---|---|---|---|---|
| App entry | Single small sample app | Route-based dual admin showcase | Replaced monolithic entry with lazy-loaded landing, shadcn suite, and AntD suite | `src/app.tsx` |
| Domain model | Small `chat-history` sample | Full command-center mock domain | Added shared types, seed data, metrics, provider, ACL, and resource factory | `src/domain/admin/*` |
| shadcn suite | Early sample foundation | Full seven-page product-style suite | Added custom shell, dashboard, data screens, dialogs, and settings | `src/shadcn-admin/*` |
| AntD suite | Missing entirely | Full seven-page enterprise suite | Added official `@refinedev/antd` powered pages, shell, drawers, and settings forms | `src/antd-admin/*` |
| Landing page | Missing | Comparison landing page | Added top-level route explaining both suites and their tradeoffs | `src/pages/home/landing-page.tsx` |
| Build structure | Single heavy entry | Lazy-loaded routes plus vendor chunking | Added route lazy loading and manual vendor chunking in Vite | `src/app.tsx`, `vite.config.ts` |
| Docs | Old single-suite README | Dual-suite docs | Rewrote README to describe routes, architecture, and extension points | `README.md` |

### 2.2 Flow Diagram

```mermaid
flowchart TD
    A["Browser Route"] --> B["src/app.tsx"]
    B --> C["Landing Page"]
    B --> D["/shadcn/*"]
    B --> E["/antd/*"]
    D --> F["Refine + shadcn suite"]
    E --> G["Refine + AntD suite"]
    F --> H["Shared admin resources"]
    G --> H
    H --> I["createAdminDataProvider()"]
    H --> J["createAdminAccessControlProvider()"]
    I --> K["In-memory domain store"]
    H --> L["Dashboard metrics + formatters"]
```

### 2.3 Low-Fidelity Prototype

```text
/ (landing)
+---------------------------------------------------------------+
| Dual-suite intro + comparison cards                           |
+---------------------------------------------------------------+
| Shared-domain explanation | architecture notes                |
+---------------------------------------------------------------+

/shadcn/*
+----------------------+----------------------------------------+
| Dark custom sidebar   | Premium dashboard / tables / dialogs  |
| grouped resources     | product-style cards and charts        |
+----------------------+----------------------------------------+

/antd/*
+----------------------+----------------------------------------+
| Enterprise sider      | Dense tables / drawers / forms        |
| grouped resources     | conventional operations workflow      |
+----------------------+----------------------------------------+
```

### 2.4 Domain Diagram

```mermaid
erDiagram
    CONVERSATION {
        string id
        string customerId
        string company
        string status
        string priority
        string queue
        string assignee
        string updatedAt
    }
    CUSTOMER {
        string id
        string company
        string owner
        string tier
        string health
        number mrr
        string renewalDate
    }
    KNOWLEDGE {
        string id
        string title
        string status
        string locale
        string linkedAutomation
    }
    AUTOMATION {
        string id
        string name
        string status
        number successRate
        string linkedQueue
    }
    TEAM_MEMBER {
        string id
        string name
        string status
        string queue
        number csat
    }
    CUSTOMER ||--o{ CONVERSATION : owns
    KNOWLEDGE }o--|| AUTOMATION : links_to
    TEAM_MEMBER }o--|| CONVERSATION : assigned_to
```

## 3. Global Definition of Done (DoD)

- [x] Typecheck and build pass
- [x] Two distinct admin suites exist in one repository
- [x] Shared business domain powers both suites
- [x] README reflects actual delivered architecture
- [x] No known compile-time regressions remain
- [ ] Browser-level manual QA performed in a live session

## 4. User Stories

### US-001: Compare two admin UI strategies on one Refine backbone
**Description:** As a frontend architect, I want to compare a custom-source shadcn suite and an enterprise Ant Design suite without changing the backend contract.

**Acceptance Criteria:**
- [x] `/shadcn/*` and `/antd/*` both run from the same repo.
- [x] Both use the same business resource model.
- [x] The suites feel visually and structurally distinct.

### US-002: Experience a complete middle-office, not a skeleton
**Description:** As a product team, I want multiple real pages and dashboard views so the repo feels like a believable command center.

**Acceptance Criteria:**
- [x] Each suite contains dashboard, conversations, customers, knowledge, automations, team, and settings pages.
- [x] Data pages include filtering, sorting, pagination, and detail surfaces.
- [x] The landing page explains what each suite is for.

### US-003: Preserve Refine as the logic layer
**Description:** As an engineering team, I want Refine to continue owning resources, table state, provider wiring, and ACL even when the visual stack changes.

**Acceptance Criteria:**
- [x] Shared resources are generated through one factory.
- [x] Shared ACL rules affect both suites.
- [x] Shared provider logic backs both suites.

## 5. Functional Requirements

### FR-1
The project must run as one Vite + React + TypeScript application.

### FR-2
The app must provide a landing page plus two suite namespaces: `/shadcn/*` and `/antd/*`.

### FR-3
Both suites must operate on the same modeled business domain.

### FR-4
The domain must support filtering, sorting, and pagination through Refine.

### FR-5
The shadcn suite must use local-source official shadcn component files.

### FR-6
The Ant Design suite must use official `antd` and `@refinedev/antd` integrations.

### FR-7
README must explain how to run and navigate the showcase.

## 6. Non-Goals

- Connecting a real backend service
- Implementing auth/login screens
- Adding full create/edit/delete workflows for every resource
- Adding automated unit, integration, or E2E test suites
- Optimizing Ant Design vendor size beyond current chunk-level separation

## 7. Verification Evidence

- `npm run build`

### Actual Outcome

- `npm run build` passed on 2026-03-27 after the dual-suite implementation was completed.
- Landing page, shadcn suite, and Ant Design suite all build successfully from one repo.
- Route-level lazy loading and manual vendor chunking were added so the landing page no longer downloads both suites eagerly.
- The build still reports a large Ant Design vendor chunk warning; this is a packaging/performance follow-up, not a compile blocker.

## 8. Deviations & Follow-up

### Variances

- The project evolved from a single-suite shadcn example into a dual-suite showcase without creating a second app.
- Verification stayed at build level because no browser automation harness exists in the repo.
- Ant Design reset CSS was intentionally not kept global to avoid style bleed into the shadcn suite.

### Follow-up

- Add browser-level verification or Playwright coverage for both route namespaces.
- Consider deeper chunking or page-level lazy loading inside the Ant Design suite if bundle size becomes a priority.
- Swap the in-memory provider for a real REST, GraphQL, or BFF-backed provider.
