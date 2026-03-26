# PRD: Refine + shadcn/ui Example Admin Scaffold

## 1. Introduction & Goals

This task delivers a greenfield example admin project that demonstrates a clean 2026-style separation:

- Refine owns resource definition, table state, filtering, sorting, pagination, and route-aware state sync.
- Official shadcn CLI generated UI components live in the repository and own layout, visual hierarchy, and interaction polish.
- The sample stays intentionally small by focusing on one concrete resource: `chat-history`.

### Measurable Objectives

- Provide a runnable Vite + React + TypeScript project.
- Demonstrate one dashboard route and one Refine resource list route.
- Keep UI primitives local under `src/components/ui/`.
- Verify the scaffold with a successful production build.

## 2. Implementation Guide

### Core Logic

The application boots from `src/app.tsx`, where `Refine` is connected to:

- `@tanstack/react-query` for query orchestration.
- `@refinedev/react-router` for route integration.
- `src/providers/data-provider.ts` for resource CRUD/list behavior.
- `src/providers/access-control.ts` for a minimal ACL example.

The `chat-history` page uses `useTable` so that filter, sort, page size, and page state are driven by Refine instead of ad hoc local state.

### Database/State Changes

No external database or server schema is introduced. The sample uses an in-memory structured dataset:

- `ChatHistoryRecord` type in `src/data/chat-history.ts`
- Seed array `chatHistorySeed`
- In-memory store inside `src/providers/data-provider.ts`

### Affected Files

- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `index.html`
- `components.json`
- `src/app.tsx`
- `src/resources.ts`
- `src/index.css`
- `src/data/chat-history.ts`
- `src/providers/data-provider.ts`
- `src/providers/access-control.ts`
- `src/components/layout/app-shell.tsx`
- `src/components/ui/*.tsx`
- `components.json`
- `tsconfig.app.json`
- `vite.config.ts`
- `src/pages/dashboard/*`
- `src/pages/chat-history/*`
- `README.md`

### 2.1 Change Matrix

| Change Target | Current State | Target State | How to Modify | Affected Files |
|---|---|---|---|---|
| Project bootstrap | Empty repository | Runnable frontend scaffold | Add Vite, TypeScript, index entry, and build scripts | `package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html` |
| Resource definition | No resource model | `dashboard` and `chat-history` resources | Register Refine resources and route bindings | `src/app.tsx`, `src/resources.ts` |
| Data layer | No backend integration | Local mock provider with filtering, sorting, pagination | Implement a focused `DataProvider` against in-memory seed data | `src/providers/data-provider.ts`, `src/data/chat-history.ts` |
| Access control | No action policy | Demonstrative ACL gate for delete action | Add `accessControlProvider` and expose read-first behavior | `src/providers/access-control.ts`, `src/pages/chat-history/chat-history-list-page.tsx` |
| UI primitives | No component system | Local-source official shadcn CLI primitives | Generate button, badge, card, input, and table components under repo ownership | `src/components/ui/button.tsx`, `src/components/ui/badge.tsx`, `src/components/ui/card.tsx`, `src/components/ui/input.tsx`, `src/components/ui/table.tsx`, `components.json` |
| CLI compatibility | No shadcn CLI path alignment | CLI writes to the intended component directory and generated imports resolve | Adjust alias targets for generation and add `src/*` path resolution for generated imports | `components.json`, `tsconfig.app.json`, `vite.config.ts` |
| App shell | No navigation or layout | Sidebar-driven dashboard shell | Add local layout component with resource navigation and architecture summary | `src/components/layout/app-shell.tsx` |
| Dashboard page | No landing experience | Architectural intro page with summary cards | Compose metrics and narrative cards from local data | `src/pages/dashboard/dashboard-page.tsx` |
| Chat history page | No data screen | Refine-driven list with search, filters, sorting, and pagination | Build a resource page around `useTable` and local UI components | `src/pages/chat-history/chat-history-list-page.tsx` |
| Developer onboarding | No docs | Clear run/build instructions and folder map | Add README with extension guidance | `README.md` |

### 2.2 Flow Diagram

```mermaid
flowchart TD
    A["Browser Route"] --> B["src/app.tsx"]
    B --> C["Refine Provider Layer"]
    C --> D["routerProvider"]
    C --> E["QueryClientProvider"]
    C --> F["dataProvider"]
    C --> G["accessControlProvider"]
    F --> H["chatHistorySeed + in-memory store"]
    C --> I["useTable in chat-history page"]
    I --> J["Local UI components"]
    J --> K["Rendered dashboard shell and table"]
```

### 2.3 Low-Fidelity Prototype

```text
+---------------------------------------------------------------+
| Sidebar                                                      |
|  - 概览                                                      |
|  - 对话历史                                                  |
|  - 分层说明卡                                                |
+------------------------------+--------------------------------+
| Dashboard / Resource Header  | Top summary / action area      |
+------------------------------+--------------------------------+
| Filter Bar: search | status tabs | sort button                |
+---------------------------------------------------------------+
| Table: user | message | channel | sentiment | status | owner |
+---------------------------------------------------------------+
| Footer: current page / total / prev / next                    |
+---------------------------------------------------------------+
```

### 2.4 ER Diagram

```mermaid
erDiagram
    CHAT_HISTORY {
        string id
        string user
        string channel
        string status
        string sentiment
        string lastMessage
        int messageCount
        string owner
        string updatedAt
    }
```

### 2.8 Interactive Prototype Change Log

No interactive prototype file changes in this PRD.

## 3. Global Definition of Done (DoD)

- [x] Typecheck and build pass
- [ ] Verify visually in browser
- [x] Follows the scaffold’s coding conventions
- [x] No known regressions within this new sample scope

## 4. User Stories

### US-001: Browse an example Refine resource
**Description:** As a frontend architect, I want a minimal resource list built with Refine so that I can see how query logic and pagination are abstracted away from the UI layer.

**Acceptance Criteria:**
- [x] The `chat-history` route loads from a Refine resource definition.
- [x] Search, sorting, and pagination are driven by `useTable`.
- [x] The list is rendered with local UI components instead of a prepackaged admin table.

### US-002: Own the visual layer locally
**Description:** As a product team, I want UI primitives checked into the repo so that visual changes are not blocked by third-party theme constraints.

**Acceptance Criteria:**
- [x] UI primitives live under `src/components/ui/` and are generated by the official shadcn CLI.
- [x] Layout and table appearance can be changed in local source files.
- [x] The sample avoids a monolithic external admin skin.

### US-003: Demonstrate extension points
**Description:** As an engineering team, I want clear provider boundaries so that I can later swap mock data for real APIs without rewriting pages.

**Acceptance Criteria:**
- [x] Data access is isolated in `src/providers/data-provider.ts`.
- [x] ACL is isolated in `src/providers/access-control.ts`.
- [x] README describes how to evolve the scaffold.

## 5. Functional Requirements

### FR-1
The project must boot as a Vite + React + TypeScript application with a working build script.

### FR-2
The app must register at least one business resource through Refine.

### FR-3
The `chat-history` resource must support list retrieval through a local `DataProvider`.

### FR-4
The resource list must support search, status filtering, updated-at sorting, and pagination.

### FR-5
The app must include a dashboard route that explains the architecture split.

### FR-6
The visual layer must be composed from local shadcn-style component files under `src/components/ui/`.

### FR-7
The sample must include concise onboarding documentation for install and build steps.

## 6. Non-Goals

- Integrating a real backend service
- Adding authentication screens
- Implementing create/edit/delete UI flows
- Adding automated unit or E2E test suites
- Producing a production-ready design system or full SaaS app

## 7. Verification Evidence

- `npx shadcn@latest add button input table card badge --yes --overwrite`
- `npx shadcn@latest add button --yes --overwrite`
- `npm run build`

### Actual Outcome

- `npm run build` passed on 2026-03-26.
- The scaffold builds to `dist/` with a dashboard page and a `chat-history` resource page.
- Official shadcn components are generated into `src/components/ui/`, not a stray literal alias directory.

## 8. Deviations & Follow-up

### Variances

- Used a hand-written scaffold instead of `npm create refine-app@latest` so the architectural boundaries remain explicit in a small repo.
- Kept the official shadcn generated source unchanged and solved its `src/lib/utils` imports at the project-config layer.
- Kept verification at build level because the repository started without any test harness.

### Follow-up

- Replace the mock provider with REST or GraphQL.
- Add browser-level verification or Playwright coverage.
- Expand resources beyond `chat-history`.
