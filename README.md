# Refine Dual Admin Showcase

这个仓库现在提供两套完整的中台界面，跑在同一个 Vite 应用里：

- `Refine + shadcn/ui`：更强调产品感、可定制性和本地源码所有权。
- `Refine + Ant Design`：更强调企业后台密度、表格效率和传统中台工作流。

两套界面共用同一套业务域模型、同一套 Refine `resource` 定义方式、同一套内存版 `dataProvider` 工厂和 ACL 规则，因此你可以在不改“后端契约”的前提下，直接比较两种前端架构和视觉策略。

## 运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

## 路由入口

- `/`：落地页，对比两套方案的定位和使用场景
- `/shadcn/dashboard`：Refine + shadcn/ui 套件入口
- `/antd/dashboard`：Refine + Ant Design 套件入口

## 这个仓库现在有什么

### 共享逻辑层

Refine 负责的是业务骨架，不是视觉皮肤。共享逻辑集中在 `src/domain/admin/`：

- `data.ts`：中台 mock 数据种子
- `types.ts`：业务类型定义
- `provider.ts`：Refine `DataProvider`，支持筛选、排序、分页和基础 CRUD
- `access-control.ts`：ACL 规则
- `resources.ts`：统一资源定义工厂
- `metrics.ts`：仪表盘汇总和派生指标
- `formatters.ts`：金额、时间等格式化逻辑

### shadcn 套件

`src/shadcn-admin/` 下是一套偏“产品化后台”的界面：

- 自定义侧边壳子和顶部命令栏
- 仪表盘、会话、客户、知识库、自动化、团队、设置七个页面
- UI 基础组件来自官方 shadcn CLI 生成源码，并保留在 `src/components/ui/`

### Ant Design 套件

`src/antd-admin/` 下是一套偏“企业运营台”的界面：

- Ant Design 风格的左侧导航和高密度内容布局
- 同样覆盖 dashboard、conversations、customers、knowledge、automations、team、settings
- 数据表格和列表页使用官方 `@refinedev/antd` `useTable`

## 项目结构

```text
src/
  app.tsx                         应用入口，按路由懒加载两套中台
  pages/home/landing-page.tsx    首页
  domain/admin/                  共享业务域、数据、指标、ACL、resource 工厂
  components/ui/                 官方 shadcn CLI 生成的本地 UI 源码
  shadcn-admin/                  Refine + shadcn/ui 套件
  antd-admin/                    Refine + Ant Design 套件
```

## 为什么是这种结构

- Refine 只做逻辑编排：资源、路由同步、表格状态、ACL、数据访问。
- shadcn/ui 只做视觉与交互源码：你可以直接改组件文件本身。
- Ant Design 套件保留了传统企业后台的高密度优势，适合大量 CRUD 页面。
- 两套界面共用同一个 mock “后端契约”，比较才有意义。

## shadcn 组件来源

当前仓库中的 shadcn 组件由官方 CLI 生成或覆盖写入，例如：

- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`
- `src/components/ui/table.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/select.tsx`
- `src/components/ui/dialog.tsx`
- `src/components/ui/tabs.tsx`

继续添加组件可以直接运行：

```bash
npx shadcn@latest add <component-name>
```

项目已经兼容官方 CLI 当前生成的 `src/*` 导入路径。

## 后续怎么接真实后端

1. 把 `src/domain/admin/provider.ts` 换成你自己的 REST、GraphQL 或 BFF `dataProvider`。
2. 保留 `src/domain/admin/resources.ts` 作为统一资源层，避免页面里散落硬编码。
3. 如果你要做品牌化 SaaS 中台，继续扩 `src/shadcn-admin/`。
4. 如果你要做大量标准后台页面，继续扩 `src/antd-admin/`。

## 当前验证

- `npm run build`

当前构建已通过。打包后仍会有 Ant Design vendor chunk 偏大的告警，这是组件库体量带来的产物级提醒，不影响开发和运行。
