import type { AccessControlProvider } from "@refinedev/core";

export const accessControlProvider: AccessControlProvider = {
  can: async ({ resource, action }) => {
    if (resource === "chat-history" && action === "delete") {
      return {
        can: false,
        reason: "示例项目把重点放在列表与查询，删除动作故意锁定用于演示 ACL。",
      };
    }

    return {
      can: true,
    };
  },
};
