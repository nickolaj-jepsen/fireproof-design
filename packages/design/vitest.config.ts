import astro from "@astrojs/vite-plugin-astro";
import { defineConfig } from "vitest/config";
import { className } from "./scripts/css.ts";

/** Astro looks for what a script became in a build for the browser, and there is none here. */
const withoutScripts = {
  name: "without-scripts",
  enforce: "pre" as const,
  transform: (code: string, id: string) =>
    id.endsWith(".astro") ? code.replaceAll(/<script>[\s\S]*?<\/script>/g, "") : undefined,
};

export default defineConfig({
  plugins: [withoutScripts, astro()],
  css: { modules: { generateScopedName: (local, file) => className(local, file) } },
  test: {
    include: ["test/**/*.test.{ts,tsx}"],
    css: { include: [/\.module\.css$/], modules: { classNameStrategy: "scoped" } },
  },
});
