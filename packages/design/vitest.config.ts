import { defineConfig } from "vitest/config";
import { className } from "./scripts/css.ts";

export default defineConfig({
  css: { modules: { generateScopedName: (local, file) => className(local, file) } },
  test: {
    include: ["test/**/*.test.{ts,tsx}"],
    css: { include: [/\.module\.css$/], modules: { classNameStrategy: "scoped" } },
  },
});
