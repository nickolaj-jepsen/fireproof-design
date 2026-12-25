import { type ComponentProps, isValidElement, type ReactNode } from "react";
import { Code } from "./components/code/code.tsx";
import { Command } from "./components/command/command.tsx";
import { CopyButton } from "./components/copy/copy.tsx";
import { Link } from "./components/link/link.tsx";
import { Table } from "./components/table/table.tsx";
import { fence, leaves, type MarkdownWords, WORDS } from "./fence.ts";
import type { Highlight } from "./highlight.ts";
import type { LinkElement } from "./lib.ts";

export type { Highlight, MarkdownWords };

export interface MarkdownOptions {
  /** Colors the code. `highlighter` from `@fireproofed/design/shiki` makes one. */
  highlight?: Highlight;
  /** Draws the links that stay on the site, such as the one of your router. */
  link?: LinkElement;
  /** The level a `##` gets: 3 under a heading of your own. 2 unless set. */
  level?: 2 | 3 | 4;
  /** Its own words, for a text in another language. */
  words?: Partial<MarkdownWords>;
}

/** What react-markdown gives a component besides its props. */
interface Extra {
  node?: { children?: { data?: { meta?: string | null } }[] };
}

/** What goes on the element. */
const own = <P extends Extra>(props: P): Omit<P, "node"> => {
  const { node: _, ...rest } = props;
  return rest;
};

/**
 * The components that Markdown is drawn with, for `components` of react-markdown, MDX and what works like them. Put
 * the text in a `Prose`, and call this once, outside of your component.
 */
export function markdownComponents({
  highlight,
  link: A = "a",
  level = 2,
  words,
}: MarkdownOptions = {}) {
  const say = { ...WORDS, ...words };

  const heading = (depth: number) =>
    function Heading(props: ComponentProps<"h1"> & Extra) {
      const H = `h${Math.min(6, depth + level - 2)}` as "h1";
      return <H {...own(props)} />;
    };
  const cell = (Tag: "td" | "th") =>
    function Cell(props: ComponentProps<"td"> & Extra) {
      const { style, ...rest } = own(props);
      return style?.textAlign === "right" ? (
        <Tag {...rest} data-align="end" />
      ) : (
        <Tag {...rest} style={style} />
      );
    };

  return {
    h1: heading(1),
    h2: heading(2),
    h3: heading(3),
    h4: heading(4),
    h5: heading(5),
    h6: heading(6),
    th: cell("th"),
    td: cell("td"),

    table({ children }: ComponentProps<"table"> & Extra) {
      return <Table aria-label={say.table}>{children}</Table>;
    },

    a(props: Omit<ComponentProps<"a">, "ref"> & Extra) {
      const { href = "", ...rest } = own(props);
      if (leaves(href)) return <Link external externalLabel={say.external} {...rest} href={href} />;
      return <A {...rest} href={href} />;
    },

    pre({ node, children, ...props }: ComponentProps<"pre"> & Extra) {
      if (!isValidElement<{ className?: string; children?: ReactNode }>(children))
        return <pre {...props}>{children}</pre>;
      const { className, children: inner } = children.props;
      const text = typeof inner === "string" ? inner : undefined;
      const language = /language-(\S+)/.exec(className ?? "")?.[1];
      const block = fence(text ?? "\n\n", language, node?.children?.[0]?.data?.meta ?? undefined);
      const copy = (what?: string) => (
        <CopyButton value="" done={say.copied} aria-label={what && `${say.copy} ${what}`}>
          {say.copy}
        </CopyButton>
      );
      if (block.command !== undefined) return <Command command={block.command} copy={copy()} />;
      const { code, lang, name } = block;
      const head = { name, "aria-label": name ?? say.code, copy: name && copy(name) };
      // Another plugin has colored it already.
      if (text === undefined) return <Code {...head}>{inner}</Code>;
      return <Code {...head} {...{ code, lang, highlight }} />;
    },
  };
}
