import { defineConfig } from "vite";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@scripts": path.resolve(import.meta.dirname, "src/scripts"),
      "@styles": path.resolve(import.meta.dirname, "src/assets/styles"),
      "@fonts": path.resolve(import.meta.dirname, "src/assets/fonts"),
    },
  },
});
