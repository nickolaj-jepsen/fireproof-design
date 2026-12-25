import { unified } from "@astrojs/markdown-remark";
import { rehypeFireproof } from "@fireproofed/design/rehype";
import { defineConfig } from "astro/config";
import { highlight } from "./src/highlight.ts";

export default defineConfig({
  markdown: {
    syntaxHighlight: false,
    processor: unified({ rehypePlugins: [[rehypeFireproof, { highlight }]] }),
  },
});
