// # Vitest: React plugin, @/ paths, jsdom, setup file

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true }, // '@/...' imports work as in Next.js
  test: {
    environment: "jsdom", // a browser-like DOM for components
    setupFiles: ["./vitest.setup.ts"], // runs before every test file
  },
});
