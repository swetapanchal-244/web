import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            "@shared-ui": fileURLToPath(new URL("../shared-ui/src", import.meta.url)),
        },
        dedupe: ["react", "react-dom"],
    },
    server: {
        fs: { allow: [".."] },
    },
});