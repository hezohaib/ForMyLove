import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

const clientRoot = path.resolve(import.meta.dirname, "client");

export default defineConfig({
  root: clientRoot,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(clientRoot, "src"),
    },
  },
  server: {
    host: true,
  },
});
