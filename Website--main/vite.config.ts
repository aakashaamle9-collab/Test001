import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const adminEntryPlugin = {
  name: "serve-admin-entrypoint",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (!req.url) {
        next();
        return;
      }

      const pathname = req.url.split("?")[0];
      if (pathname === "/admin" || pathname === "/admin/") {
        const filePath = path.join(rootDir, "public", "admin", "index.html");
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(readFileSync(filePath, "utf8"));
        return;
      }

      next();
    });
  },
};

export default defineConfig({
  server: {
    port: 5173,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [tailwindcss(), viteReact(), adminEntryPlugin],
  build: {
    outDir: "dist",
    sourcemap: false,
    cssCodeSplit: true,
    target: "es2020",
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-helmet-async"],
          "vendor-router": ["@tanstack/react-router", "@tanstack/react-query"],
          "vendor-motion": ["gsap", "lenis"],
        },
      },
    },
  },
});
