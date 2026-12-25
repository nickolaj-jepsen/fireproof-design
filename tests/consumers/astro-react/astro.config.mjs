import { unified } from "@astrojs/markdown-remark";
import react from "@astrojs/react";
import { rehypeFireproof } from "@fireproofed/design/rehype";
import { defineConfig } from "astro/config";
import { highlight } from "./src/highlight.ts";

export default defineConfig({
  integrations: [react()],
  markdown: {
    syntaxHighlight: false,
    processor: unified({ rehypePlugins: [[rehypeFireproof, { highlight }]] }),
  },
});
