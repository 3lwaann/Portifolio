import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const buildDate = new Date().toISOString();

export default defineConfig({
  plugins: [react()],
  define: { __BUILD_DATE__: JSON.stringify(buildDate) },
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
});
