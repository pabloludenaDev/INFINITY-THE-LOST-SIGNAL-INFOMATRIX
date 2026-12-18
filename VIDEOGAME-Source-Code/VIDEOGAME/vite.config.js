import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

function normalizeBase(value) {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "/") return "/";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}/`;
}

export default defineConfig({
  base: normalizeBase(process.env.VITE_BASE_PATH ?? "/"),
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url))
      }
    }
  },
  server: {
    host: "127.0.0.1",
    strictPort: true
  }
});
