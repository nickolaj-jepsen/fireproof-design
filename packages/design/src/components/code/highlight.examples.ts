import { createHighlighter } from "shiki";
import { fireproof, highlighter } from "../../shiki.ts";

const shiki = await createHighlighter({
  themes: [fireproof],
  langs: ["ts", "json", "md", "scad"],
});
/**
 * What a site has once, for all of its code. Here without the 500ms that Shiki has for a line: on a busy machine the
 * first line can take longer, and the rest of it is then plain.
 */
export const highlight = highlighter({
  getLoadedLanguages: () => shiki.getLoadedLanguages(),
  codeToTokens: (code, options) => shiki.codeToTokens(code, { ...options, tokenizeTimeLimit: 0 }),
});
