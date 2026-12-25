import { escape } from "../../astro.ts";
import type { CodeToken, Highlight } from "../../highlight.ts";

/** `marked` is a line the text is about. The others are what changed. */
export type CodeMark = "marked" | "added" | "removed";

export interface Source {
  code: string;
  /** The language, by the name the highlighter has for it: "ts". */
  lang?: string | undefined;
  /** Colors the words. `highlighter` from `@fireproofed/design/shiki` makes one. */
  highlight?: Highlight | undefined;
  /** Lines that stand out, by their number: `{ 2: "removed", 3: "added" }`. */
  marks?: Readonly<Record<number, CodeMark>> | undefined;
}

function word({ content, color, bold, italic }: CodeToken): string {
  const text = escape(content);
  if (!color && !bold && !italic) return text;
  const style = [
    color && `color:${color}`,
    bold && "font-weight:bold",
    italic && "font-style:italic",
  ].filter(Boolean);
  return `<span style="${escape(style.join(";"))}">${text}</span>`;
}

/** The inside of the `code`, as one text. A component for each line or word would take many times as long. */
export function draw({ code, lang, highlight, marks, wrap }: Source & { wrap: boolean }): string {
  const colored = lang === undefined ? undefined : highlight?.(code, lang);
  if (!colored && !marks && !wrap) return escape(code);
  return code
    .split("\n")
    .map((text, i) => {
      const words = colored?.[i]?.map(word).join("") ?? escape(text);
      if (!marks && !wrap) return words;
      // An element of its own is what it takes to mark a line, or to indent the rest of a long one.
      const mark = marks?.[i + 1];
      const indent = wrap ? text.length - text.trimStart().length : 0;
      return `<span class="fp-code-line"${mark ? ` data-mark="${mark}"` : ""}${
        indent ? ` style="--fp-code-indent:${indent}"` : ""
      }>${words}</span>`;
    })
    .join("\n");
}
