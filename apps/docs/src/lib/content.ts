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
  { id: "charts", title: "Charts" },
  { id: "controls", title: "Controls" },
  { id: "feedback", title: "Feedback" },
] as const;

/** In the order of the list beside every component. */
export const ordered: Component[] = groups.flatMap((group) =>
  components.filter((c) => c.group === group.id),
);

/** An example's name as it stands in an address. */
export const idOf = (name: string): string =>
  name
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-|-$/g, "");

const exported = new Set(components.flatMap((c) => c.react));

/** The source of a React example, under the imports that the one for Astro already has. */
export function withImports(source: string): string {
  const tags = [...source.matchAll(/<([A-Z]\w*)/g)].map(([, tag = ""]) => tag);
  const names = [...new Set(tags)].filter((tag) => exported.has(tag)).toSorted();
  const line = `import { ${names.join(", ")} } from "@fireproofed/design/react";`;
  // As many names on a line as fit, or the start of a long source would be nothing but names.
  const filled = names.join(", ").replaceAll(/(.{1,96})(?: |$)/g, "  $1\n");
  const imports = [
    line.length <= 100 ? line : `import {\n${filled}} from "@fireproofed/design/react";`,
    source.includes("highlight={highlight}") && 'import { highlight } from "../highlight.ts";',
  ];
  return `${imports.filter(Boolean).join("\n")}\n\n${source}`;
}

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
    ],
  },
];

export const docText = (slug: string): string =>
  readFileSync(join(root, "docs", `${slug}.md`), "utf8");
export const agentsText = (): string => readFileSync(join(root, "dist/AGENTS.md"), "utf8");

export const markdownFiles = (): string[] => globSync("**/*.md", { cwd: join(root, "dist/docs") });
export const fileText = (file: string): string =>
  readFileSync(join(root, "dist/docs", file), "utf8");
