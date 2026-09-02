import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  root: "client",
  plugins: [react(), tailwindcss()],
  server: { host: "0.0.0.0", allowedHosts: true },
  build: { outDir: "../dist/public", emptyOutDir: true },
});
