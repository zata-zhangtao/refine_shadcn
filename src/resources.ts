import { Home, MessageSquareText } from "lucide-react";

export const resources = [
  {
    name: "dashboard",
    list: "/",
    meta: {
      label: "概览",
      icon: Home,
    },
  },
  {
    name: "chat-history",
    list: "/chat-history",
    meta: {
      label: "对话历史",
      icon: MessageSquareText,
    },
  },
] as const;
