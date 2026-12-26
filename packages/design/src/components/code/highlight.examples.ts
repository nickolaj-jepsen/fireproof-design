import { createHighlighter } from "shiki";
import { fireproof, highlighter } from "../../shiki.ts";

/** What a site has once, for all of its code. */
export const highlight = highlighter(
  await createHighlighter({ themes: [fireproof], langs: ["ts", "json", "md", "scad"] }),
);
