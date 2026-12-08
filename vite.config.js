import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages project sites are hosted under /<repository-name>/.
  // Vite replaces this with the correct base path during production builds.
  base: process.env.GITHUB_ACTIONS ? "/living-world/" : "./",
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true
  },
  preview: {
    host: "0.0.0.0",
    port: 4173,
    strictPort: true
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"]
  }
});
