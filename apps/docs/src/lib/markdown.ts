import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { fireproof } from "@fireproofed/design/shiki";
import { createHighlighter } from "shiki";

/** A path on this site, under the base it is served from. */
export const url = (path: string): string =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;

const processor = await createMarkdownProcessor({
  gfm: true,
  smartypants: { quotes: true, dashes: false, ellipses: false, backticks: false },
  syntaxHighlight: "shiki",
  shikiConfig: { theme: fireproof },
});

/** The documents link to each other as files, so that the links also work in an editor. Here they are pages. */
const links = (text: string): string =>
  text
    .replaceAll(/\]\(\.\.\/([\w-]+)\/\)/g, (_, name: string) => `](${url(`/components/${name}/`)})`)
    .replaceAll(
      /\]\(components\/([\w-]+)\.md\)/g,
      (_, name: string) => `](${url(`/components/${name}/`)})`,
    )
    .replaceAll(
      /\]\(templates\/([\w-]+)\)/g,
      (_, name: string) => `](${url(`/templates/${name}/`)})`,
    )
    .replaceAll(/\]\((?:docs\/)?([\w-]+)\.md\)/g, (_, name: string) => `](${url(`/${name}/`)})`);

export interface Rendered {
  html: string;
  headings: { depth: number; slug: string; text: string }[];
}
export async function markdown(text: string): Promise<Rendered> {
  const { code, metadata } = await processor.render(links(text));
  return { html: code, headings: metadata.headings };
}

/** A line of Markdown, without the paragraph around it. */
export const inline = async (text: string): Promise<string> =>
  (await markdown(text)).html.trim().replace(/^<p>([\s\S]*)<\/p>$/, "$1");

const highlighter = await createHighlighter({
  themes: [fireproof],
  langs: ["html", "tsx", "css", "bash", "json"],
});
/** The inside of a <code>, as spans that take their colors from the page. */
export const highlight = (code: string, lang: string): string =>
  highlighter
    .codeToHtml(code, { lang, theme: "fireproof", structure: "inline" })
    .replaceAll("<br>", "\n");
