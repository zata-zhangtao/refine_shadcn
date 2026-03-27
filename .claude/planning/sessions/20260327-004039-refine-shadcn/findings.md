# Findings & Decisions
<!--
  WHAT: Your knowledge base for the task. Stores everything you discover and decide.
  WHY: Context windows are limited. This file is your "external memory" - persistent and unlimited.
  WHEN: Update after ANY discovery, especially after 2 view/browser/search operations (2-Action Rule).
-->

## Requirements
<!--
  WHAT: What the user asked for, broken down into specific requirements.
  WHY: Keeps requirements visible so you don't forget what you're building.
  WHEN: Fill this in during Phase 1 (Requirements & Discovery).
  EXAMPLE:
    - Command-line interface
    - Add tasks
    - List all tasks
    - Delete tasks
    - Python implementation
-->
<!-- Captured from user request -->
- User no longer wants a concept-only scaffold; they want the interface itself to feel complete.
- The repository must now provide two distinct admin experiences: `Refine + shadcn/ui` and `Refine + Ant Design`.
- Both suites should feel like real middle-office products rather than single-page demos.
- The result should remain runnable from the same repository and easy to compare.

## Research Findings
<!--
  WHAT: Key discoveries from web searches, documentation reading, or exploration.
  WHY: Multimodal content (images, browser results) doesn't persist. Write it down immediately.
  WHEN: After EVERY 2 view/browser/search operations, update this section (2-Action Rule).
  EXAMPLE:
    - Python's argparse module supports subcommands for clean CLI design
    - JSON module handles file persistence easily
    - Standard pattern: python script.py <command> [args]
-->
<!-- Key discoveries during exploration -->
- Refine’s official Ant Design integration remains the supported path through `@refinedev/antd`.
- Refine’s AntD integration is designed to hand table/form props directly into Ant Design components, which reduces page plumbing.
- The current repository already has a working Refine + shadcn foundation, so the fastest expansion path is to add a second suite and a shared domain rather than creating two unrelated projects.
- The root application already routes `/`, `/shadcn/*`, and `/antd/*`; however, `src/app.tsx` imports `@/antd-admin/app` before that suite exists, so the project is currently in a broken intermediate state.
- The shared mock domain is already substantial: resources, seed data, metrics, formatting helpers, access control, and an in-memory `DataProvider` factory are present under `src/domain/admin/*`.
- The shadcn suite already has a dedicated shell plus pages for dashboard, conversations, customers, knowledge, automations, team, and settings, which means the remaining work is primarily verification/fixes plus a full Ant Design mirror suite.
- The installed `@refinedev/antd` package in this repo exposes `ThemedLayout`, `useTable`, `RefineThemes`, and `useNotificationProvider`; the safe local target is `ThemedLayout`, not `ThemedLayoutV2`.
- The global CSS currently only sets Tailwind and app-level base styles, so Ant Design reset/theme wiring must be introduced explicitly during suite implementation.
- Route-level lazy loading works well for this repo because the landing page and the two suites are naturally independent entry branches.
- A global `antd/dist/reset.css` import would bleed styles into the shadcn suite, so it was removed after review to keep the two surfaces visually isolated.
- Manual chunking reduces the original single-entry bundle significantly, but a large `antd` vendor chunk warning still remains as a non-blocking follow-up item.

## Technical Decisions
<!--
  WHAT: Architecture and implementation choices you've made, with reasoning.
  WHY: You'll forget why you chose a technology or approach. This table preserves that knowledge.
  WHEN: Update whenever you make a significant technical choice.
  EXAMPLE:
    | Use JSON for storage | Simple, human-readable, built-in Python support |
    | argparse with subcommands | Clean CLI: python todo.py add "task" |
-->
<!-- Decisions made with rationale -->
| Decision | Rationale |
|----------|-----------|
| Host both suites in one app with route namespaces | Easier to compare, easier to build, and avoids duplicated bootstrapping/tooling |
| Share a single mock business domain across both suites | Lets the UI comparison focus on framework and design differences instead of data inconsistencies |
| Treat the existing shadcn app as the base for the premium/customizable suite | It already has the right stack and can be expanded instead of discarded |
| Mirror the same resource set in the Ant Design suite instead of inventing a second IA | The user asked for two complete interfaces, and parity makes the comparison credible |
| Use `@refinedev/antd` hooks plus Ant Design layout primitives instead of inventing a custom data abstraction | This keeps the AntD suite aligned with official Refine usage while still leaving room for a polished enterprise shell |
| Keep Ant Design reset styles out of the global root entry | The repository hosts two UI systems in one app, so global reset bleed would unnecessarily distort the shadcn experience |
| Add route lazy loading plus manual vendor chunking | The dual-suite app became too heavy as a single eager entry, so splitting was necessary for a sane delivery baseline |

## Issues Encountered
<!--
  WHAT: Problems you ran into and how you solved them.
  WHY: Similar to errors in task_plan.md, but focused on broader issues (not just code errors).
  WHEN: Document when you encounter blockers or unexpected challenges.
  EXAMPLE:
    | Empty file causes JSONDecodeError | Added explicit empty file check before json.load() |
-->
<!-- Errors and how they were resolved -->
| Issue | Resolution |
|-------|------------|
| `src/app.tsx` already references a missing `@/antd-admin/app` module | Implement the Ant Design suite next, then run a full build and fix type/runtime issues from both suites |
| The shadcn customers page failed to compile due to a missing `Button` import | Added the missing import and reran the build successfully |
| A global Ant Design reset import risked cross-suite visual regressions | Removed the global reset import and relied on Ant Design component styling instead |

## Resources
<!--
  WHAT: URLs, file paths, API references, documentation links you've found useful.
  WHY: Easy reference for later. Don't lose important links in context.
  WHEN: Add as you discover useful resources.
  EXAMPLE:
    - Python argparse docs: https://docs.python.org/3/library/argparse.html
    - Project structure: src/main.py, src/utils.py
-->
<!-- URLs, file paths, API references -->
- Current app entry: `src/app.tsx`
- Current shadcn suite files: `src/components/ui/*`, `src/pages/*`, `src/providers/*`
- Refine docs: `https://refine.dev/docs/ui-integrations/ant-design/introduction/`
- Refine UI registry: `https://ui.refine.dev/`

## Visual/Browser Findings
<!--
  WHAT: Information you learned from viewing images, PDFs, or browser results.
  WHY: CRITICAL - Visual/multimodal content doesn't persist in context. Must be captured as text.
  WHEN: IMMEDIATELY after viewing images or browser results. Don't wait!
  EXAMPLE:
    - Screenshot shows login form has email and password fields
    - Browser shows API returns JSON with "status" and "data" keys
-->
<!-- CRITICAL: Update after every 2 view/browser operations -->
<!-- Multimodal content must be captured as text immediately -->
- The current repo already has one Vite app and one Refine provider, so the main architecture question is how to add a second suite cleanly.

---
<!--
  REMINDER: The 2-Action Rule
  After every 2 view/browser/search operations, you MUST update this file.
  This prevents visual information from being lost when context resets.
-->
*Update this file after every 2 view/browser/search operations*
*This prevents visual information from being lost*
