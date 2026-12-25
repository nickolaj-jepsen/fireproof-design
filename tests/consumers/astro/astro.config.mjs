import react from "@astrojs/react";
import { fireproof } from "@fireproofed/design/shiki";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [react()],
  markdown: { shikiConfig: { theme: fireproof } },
});
