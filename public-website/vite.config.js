import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@shared-ui": fileURLToPath(new URL("../shared-ui/src", import.meta.url)),
        },
        dedupe: ["react", "react-dom", "react-router-dom", "react-router"],
    },
    server: {
        fs: { allow: [".."] },
    },
});