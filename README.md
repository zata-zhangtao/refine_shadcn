# Refine + shadcn/ui 示例项目

这个仓库演示一种清晰的职责拆分：

- Refine 负责资源定义、数据 provider、分页、筛选、排序和 URL 同步。
- shadcn 风格组件直接放在仓库里，负责界面视觉、交互和后续定制空间。

## 运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

## 项目结构

```text
src/
  app.tsx                     Refine 容器与路由入口
  resources.ts                资源定义
  data/chat-history.ts        示例数据
  providers/
    data-provider.ts          本地 mock data provider
    access-control.ts         ACL 示例
  components/
    layout/app-shell.tsx      侧边栏与整体布局
    ui/                       本地 UI 源码
  pages/
    dashboard/                仪表盘页
    chat-history/             对话历史资源页
```

## 这个样板适合怎么扩

1. 把 `src/providers/data-provider.ts` 换成 REST、GraphQL 或内部 BFF provider。
2. 在 `resources.ts` 里继续增加业务资源，例如 `customers`、`invoices`、`audit-log`。
3. 按业务要求继续在 `src/components/ui/` 里调整视觉语言，而不是被第三方皮肤限制。
