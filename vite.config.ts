import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./", // важно для Android — делает пути относительными
  build: {
    outDir: "dist",
  },
  server: {
    host: true,
    port: 5173,
    plugins: [react()]
  },
});

