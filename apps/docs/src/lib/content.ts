/** Everything the docs show comes from the package: its documents, contracts, examples and tokens. */
import { globSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import components from "@fireproofed/design/components.json";
import tokens from "@fireproofed/design/tokens.json";

const root = dirname(createRequire(import.meta.url).resolve("@fireproofed/design/package.json"));

export { components, tokens };
export type Component = (typeof components)[number];

export const groups = [
  { id: "page", title: "Page" },
  { id: "content", title: "Content" },
  { id: "controls", title: "Controls" },
  { id: "feedback", title: "Feedback" },
] as const;

export interface Doc {
  slug: string;
  title: string;
  /** For the page's lead and its description. */
  summary: string;
}
export const docs: { group: string; pages: Doc[] }[] = [
  {
    group: "Start",
    pages: [
      {
        slug: "frameworks",
        title: "Use it",
        summary: "Sets it up in HTML, React, Astro and others.",
      },
      {
        slug: "principles",
        title: "Principles",
        summary: "Says what wins when good things pull apart.",
      },
      { slug: "voice", title: "Voice", summary: "Says how the words should sound, with examples." },
      { slug: "patterns", title: "Patterns", summary: "Answers which component to use, and when." },
      {
        slug: "markdown",
        title: "Markdown",
        summary: "Draws a text in Markdown with the components, and colors its code.",
      },
    ],
  },
  {
    group: "Foundations",
    pages: [
      { slug: "color", title: "Color", summary: "Names colors by their job, in 2 equal themes." },
      {
        slug: "type",
        title: "Type",
        summary: "Uses a serif for reading and a mono for what you type.",
      },
      { slug: "space", title: "Space", summary: "Keeps everything on an 8px rhythm." },
      {
        slug: "panels",
        title: "Panels and density",
        summary: "Packs a page more tightly with 2 switches.",
      },
      {
        slug: "accessibility",
        title: "Accessibility",
        summary: "Says what the components do, and what is left to you.",
      },
    ],
  },
];

export const docText = (slug: string): string =>
  readFileSync(join(root, "docs", `${slug}.md`), "utf8");
export const agentsText = (): string => readFileSync(join(root, "dist/AGENTS.md"), "utf8");

export const markdownFiles = (): string[] => globSync("**/*.md", { cwd: join(root, "dist/docs") });
export const fileText = (file: string): string =>
  readFileSync(join(root, "dist/docs", file), "utf8");
