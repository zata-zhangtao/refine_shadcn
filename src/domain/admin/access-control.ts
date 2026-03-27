import type { AccessControlProvider } from "@refinedev/core";

export function createAdminAccessControlProvider(): AccessControlProvider {
  return {
    can: async ({ resource, action }) => {
      if (resource === "knowledge" && action === "delete") {
        return {
          can: false,
          reason: "Knowledge content is locked in this demo to mimic editorial controls.",
        };
      }

      if (resource === "customers" && action === "delete") {
        return {
          can: false,
          reason: "Customer records are read-only in the command center demo.",
        };
      }

      return { can: true };
    },
  };
}
