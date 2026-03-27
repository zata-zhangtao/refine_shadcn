import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
export default defineConfig({
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes("node_modules/recharts")) {
                        return "charts";
                    }
                    if (id.includes("node_modules/antd") || id.includes("node_modules/@ant-design")) {
                        return "antd";
                    }
                    if (id.includes("node_modules/@refinedev") || id.includes("node_modules/@tanstack/react-query")) {
                        return "refine";
                    }
                    if (id.includes("node_modules/react") ||
                        id.includes("node_modules/react-dom") ||
                        id.includes("node_modules/react-router")) {
                        return "react-vendor";
                    }
                    if (id.includes("node_modules/@radix-ui") ||
                        id.includes("node_modules/lucide-react") ||
                        id.includes("node_modules/class-variance-authority") ||
                        id.includes("node_modules/clsx") ||
                        id.includes("node_modules/tailwind-merge")) {
                        return "ui-vendor";
                    }
                },
            },
        },
    },
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
            "src": path.resolve(__dirname, "./src"),
        },
    },
});
