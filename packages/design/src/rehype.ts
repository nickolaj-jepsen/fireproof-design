/** Marks up the tables, the code and the links of a Markdown text as the components do, for Astro and other tools that build on rehype. */
import { words as wordsOf } from "./components/command/words.ts";
import { fence, leaves, type MarkdownWords, WORDS } from "./fence.ts";
import type { CodeToken, Highlight } from "./highlight.ts";

export type { Highlight, MarkdownWords };

export interface RehypeOptions {
  /**
   * Colors the code. `highlighter` from `@fireproofed/design/shiki` makes one. Code that another plugin has colored
   * before this one stays as it is.
   */
  highlight?: Highlight;
  /** The level a `##` gets: 3 under a heading of your own. 2 unless set. */
  level?: 2 | 3 | 4;
  /**
   * Gives a link (`href`) or a picture (`src`) another address, such as the page that a `.md` file became. It comes before
   * anything else looks at the address. Without one in return, the attribute goes away.
   */
  urlTransform?: (url: string, key: "href" | "src") => string | null | undefined;
  /** Its own words, for a text in another language. */
  words?: Partial<MarkdownWords>;
}

interface Node {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
  data?: { meta?: string | null };
}

const el = (tagName: string, properties: Record<string, unknown>, children: Node[]): Node => ({
  type: "element",
  tagName,
  properties,
  children,
});
const text = (value: string): Node => ({ type: "text", value });
const textOf = (node: Node): string => node.value ?? (node.children ?? []).map(textOf).join("");
const classes = (node?: Node): string[] => [node?.properties?.className ?? []].flat().map(String);

const colored = (lines: readonly (readonly CodeToken[])[]): Node[] =>
  lines.flatMap((line, i) => [
    ...(i ? [text("\n")] : []),
    ...line.map(({ content, color, bold, italic }) => {
      const style = [
        color && `color:${color}`,
        bold && "font-weight:bold",
        italic && "font-style:italic",
      ].filter(Boolean);
      return style.length ? el("span", { style: style.join(";") }, [text(content)]) : text(content);
    }),
  ]);

/** The plugin. Put what comes out in a `fp-prose`. */
export function rehypeFireproof({ highlight, level = 2, urlTransform, words }: RehypeOptions = {}) {
  const say = { ...WORDS, ...words };

  const copy = (what: string): Node =>
    el(
      "button",
      {
        type: "button",
        className: ["fp-copy"],
        ariaLabel: `${say.copy} ${what}`,
        dataFpCopy: "",
        dataFpCopyFailed: say.failed,
        dataFpScript: "",
      },
      [
        el("span", { className: ["fp-copy-label"] }, [text(say.copy)]),
        el("span", { className: ["fp-copy-done"], ariaHidden: "true" }, [text(say.copied)]),
      ],
    );

  function block(pre: Node): Node | undefined {
    const inner = pre.children?.find((n) => n.tagName === "code");
    if (!inner) return undefined;
    // Astro leaves the language on the `pre`, and Markdown as a class on the `code`.
    const language = classes(inner)
      .find((c) => c.startsWith("language-"))
      ?.slice("language-".length);
    const found = fence(
      textOf(inner),
      language ?? (pre.properties?.dataLanguage as string | undefined),
      // Some tools keep it there, because other plugins drop the `data`.
      inner.data?.meta ?? (inner.properties?.metastring as string | undefined),
    );
    if (found.command !== undefined) {
      const parts = wordsOf(found.command).map((word) =>
        typeof word === "string"
          ? text(word)
          : el(
              "span",
              { className: ["fp-command-word"] },
              word.flatMap((piece, i) => (i ? [el("wbr", {}, []), text(piece)] : [text(piece)])),
            ),
      );
      return el("div", { className: ["fp-command"] }, [
        el("code", { className: ["fp-command-text"], dataFpCopySource: "" }, parts),
        copy(found.command),
      ]);
    }
    const { code, lang, name } = found;
    const done = (inner.children ?? []).some((n) => n.type === "element");
    const lines = done || lang === undefined ? undefined : highlight?.(code, lang);
    const content = lines ? colored(lines) : done ? inner.children : [text(code)];
    return el("div", { className: ["fp-code"] }, [
      ...(name
        ? [
            el("div", { className: ["fp-code-head"] }, [
              el("span", { className: ["fp-code-name"] }, [text(name)]),
              copy(name),
            ]),
          ]
        : []),
      el(
        "pre",
        { className: ["fp-code-body"], role: "group", ariaLabel: name ?? say.code, tabIndex: 0 },
        [el("code", { dataFpCopySource: "" }, content ?? [])],
      ),
    ]);
  }

  function readdress(node: Node): void {
    for (const key of ["href", "src"] as const) {
      const url = node.properties?.[key];
      if (urlTransform && typeof url === "string") {
        const other = urlTransform(url, key) || undefined;
        node.properties = { ...node.properties, [key]: other };
      }
    }
  }

  function change(node: Node): Node {
    readdress(node);
    const { tagName = "", properties = {} } = node;
    const depth = /^h([1-6])$/.exec(tagName)?.[1];
    if (depth) node.tagName = `h${Math.min(6, Number(depth) + level - 2)}`;
    if (tagName === "a" && leaves(String(properties.href ?? ""))) {
      node.properties = {
        ...properties,
        className: ["fp-link", ...classes(node)],
        rel: ["external", ...[properties.rel ?? []].flat()],
      };
      node.children?.push(
        el("span", { className: ["fp-visually-hidden"] }, [text(`, ${say.external}`)]),
      );
    }
    if (tagName === "td" || tagName === "th") {
      const { align, ...others } = properties;
      if (align === "right") node.properties = { ...others, dataAlign: "end" };
      else if (align)
        node.properties = {
          ...others,
          style: [others.style, `text-align:${align}`].filter(Boolean).join(";"),
        };
      // A table takes a link that is alone in the first cell for the name of the row.
      const inside = node.children ?? [];
      const parts = inside.filter((n) => n.type !== "text" || n.value?.trim());
      if (parts.length > 1 && parts.some((n) => n.tagName === "a"))
        node.children = [el("span", {}, inside)];
    }
    if (tagName === "table")
      return el(
        "div",
        { className: ["fp-table"], role: "group", tabIndex: 0, ariaLabel: say.table },
        [node],
      );
    return (tagName === "pre" && block(node)) || node;
  }

  function walk(node: Node): void {
    node.children = node.children?.map((child) => {
      walk(child);
      return change(child);
    });
  }
  return (tree: object): void => walk(tree as Node);
}

export default rehypeFireproof;
