/** The pages: what each is for, how it is written, and the HTML it gives. */
import { themeInit } from "@fireproofed/design/scripts/theme";
import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { format } from "oxfmt";
import ArticlePage from "../templates/article.tsx";
import articleSource from "../templates/article.tsx?raw";
import IndexPage from "../templates/index-page.tsx";
import indexSource from "../templates/index-page.tsx?raw";
import ItemPage from "../templates/item-page.tsx";
import itemSource from "../templates/item-page.tsx?raw";
import NotFoundPage from "../templates/not-found.tsx";
import notFoundSource from "../templates/not-found.tsx?raw";
import SettingsPage from "../templates/settings.tsx";
import settingsSource from "../templates/settings.tsx?raw";
import WorkspacePage from "../templates/workspace.tsx";
import workspaceSource from "../templates/workspace.tsx?raw";
import { url } from "./markdown.ts";

export interface Template {
  slug: string;
  title: string;
  /** What it is for, in a sentence. */
  summary: string;
  /** What to keep when it becomes a page of your own. */
  notes: string[];
  surface?: "panels";
  density?: "compact";
  accent?: "teal" | "slate" | "plum" | "moss";
  Page: ComponentType;
  source: string;
}

export const templates: Template[] = [
  {
    slug: "index",
    title: "Index",
    summary: "Lets people find one thing among many, by looking or by name.",
    notes: [
      "The title says what is here. The count and the search stand in the head of the list they are about.",
      "Use the grid when people choose by looking, and the list when they know the name. Don't show the same things in both.",
      "The search is in the address, so a result can be shared.",
    ],
    Page: IndexPage,
    source: indexSource,
  },
  {
    slug: "item",
    title: "Item",
    summary: "Shows one thing: what it is, how to get it, and the facts about it.",
    notes: [
      "The main action is under the title, before the pictures. The other ways to get it stand beside it as links.",
      "Facts go in the rail. On a phone they come after the main part, so nothing people need to act on is only there.",
      "What few people want, such as the settings, is one click away and named by what it does.",
    ],
    Page: ItemPage,
    source: itemSource,
  },
  {
    slug: "article",
    title: "Article",
    summary: "Holds running text, with pictures, code and notes where the text needs them.",
    notes: [
      "The lead gives the answer. Someone who stops there still got what they came for.",
      "Leave out the contents when there are fewer than 3 headings.",
      "The page has no main action, because reading is the point.",
    ],
    Page: ArticlePage,
    source: articleSource,
  },
  {
    slug: "settings",
    title: "Settings",
    summary: "Lets people change a few things, and shows what went wrong where it went wrong.",
    notes: [
      "The labels stand in a column of their own, so the eye can run down them.",
      "A switch works at once and is not part of what Save saves. A checkbox would be.",
      "The notice at the top counts what to fix and links to each. What was typed stays in the field.",
    ],
    Page: SettingsPage,
    source: settingsSource,
  },
  {
    slug: "workspace",
    title: "Workspace",
    summary: "Packs a sidebar, a live list and a detail pane into one window.",
    notes: [
      'Set `data-surface="panels"` and `data-density="compact"` on `html`, and optionally a `data-accent` preset for the tool\'s own color.',
      "With `fill`, each panel scrolls on its own and `height` leaves room for the masthead above.",
      "Use tinted states when status is what people scan for first, and keep one primary action in the detail pane.",
    ],
    surface: "panels",
    density: "compact",
    accent: "teal",
    Page: WorkspacePage,
    source: workspaceSource,
  },
  {
    slug: "not-found",
    title: "Not found",
    summary: "Says that a page is not here, and shows the way on.",
    notes: [
      "This is one of the few places for a joke. What happened comes first, and the way on is a link.",
      "Keep the masthead, so people can still get everywhere.",
    ],
    Page: NotFoundPage,
    source: notFoundSource,
  },
];

const markup = ({ Page }: Template): string => renderToStaticMarkup(<Page />);

/** The page as it is drawn here, where pictures are under the base of the site. */
export const drawn = (t: Template): string =>
  markup(t).replaceAll('"/pictures/', `"${url("/pictures/")}`);

export async function html(t: Template): Promise<string> {
  const body = markup(t);
  // The theme has to be set before the page is drawn.
  const theme = body.includes("data-fp-theme") ? `<script>${themeInit}</script>\n` : "";
  const attrs = [
    'lang="en"',
    t.surface && `data-surface="${t.surface}"`,
    t.density && `data-density="${t.density}"`,
    t.accent && `data-accent="${t.accent}"`,
  ]
    .filter(Boolean)
    .join(" ");
  const page = `<!doctype html>
<html ${attrs}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
${theme}<link rel="preload" href="/fireproof/fonts/source-serif-4-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fireproof/fonts/openmono-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fireproof/fonts/openmono-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/fireproof/css/fonts.css">
<link rel="stylesheet" href="/fireproof/css/all.css">
<script type="module" src="/fireproof/scripts/auto.js"></script>
</head>
<body>${body}</body>
</html>`;
  const { code, errors } = await format("page.html", page, { printWidth: 110 });
  if (errors.length) throw new Error(`${t.slug}: ${errors[0]?.message}`);
  return code.trim();
}
