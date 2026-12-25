import { fireproof, highlighter } from "@fireproofed/design/shiki";
import { createHighlighter } from "shiki";

export const highlight = highlighter(
  await createHighlighter({ themes: [fireproof], langs: ["ts", "sh", "json"] }),
);
