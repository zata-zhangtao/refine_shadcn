import {
  BookOpenText,
  Bot,
  LayoutDashboard,
  MessagesSquare,
  Settings,
  ShieldUser,
  UsersRound,
} from "lucide-react";

type SuitePrefix = "/shadcn" | "/antd";

export function createAdminResources(prefix: SuitePrefix) {
  return [
    {
      name: "dashboard",
      list: `${prefix}/dashboard`,
      meta: {
        label: "Dashboard",
        section: "Overview",
        icon: LayoutDashboard,
      },
    },
    {
      name: "conversations",
      list: `${prefix}/conversations`,
      meta: {
        label: "Conversations",
        section: "Operations",
        icon: MessagesSquare,
      },
    },
    {
      name: "customers",
      list: `${prefix}/customers`,
      meta: {
        label: "Customers",
        section: "Operations",
        icon: UsersRound,
      },
    },
    {
      name: "knowledge",
      list: `${prefix}/knowledge`,
      meta: {
        label: "Knowledge",
        section: "Operations",
        icon: BookOpenText,
      },
    },
    {
      name: "automations",
      list: `${prefix}/automations`,
      meta: {
        label: "Automations",
        section: "Operations",
        icon: Bot,
      },
    },
    {
      name: "team",
      list: `${prefix}/team`,
      meta: {
        label: "Team",
        section: "People",
        icon: ShieldUser,
      },
    },
    {
      name: "settings",
      list: `${prefix}/settings`,
      meta: {
        label: "Settings",
        section: "System",
        icon: Settings,
      },
    },
  ] as const;
}
