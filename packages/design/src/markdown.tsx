import { Children, type ComponentProps, isValidElement, type ReactNode } from "react";
import { Code } from "./components/code/code.tsx";
import codeStyles from "./components/code/code.module.css";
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
  node?:
    | {
        children?: { data?: { meta?: string | null | undefined } | undefined }[] | undefined;
      }
    | undefined;
}

/** What goes on the element. */
const own = <P extends Extra>(props: P): Omit<P, "node"> => {
  const { node: _, ...rest } = props;
  return rest;
};

/** A link with words around it. A table takes one that is alone in the first cell for the name of the row. */
const inSentence = (children: ReactNode): boolean => {
  const all = Children.toArray(children).filter((c) => typeof c !== "string" || c.trim());
  return all.length > 1 && all.some((c) => isValidElement<object>(c) && "href" in c.props);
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
      const { style, children, ...given } = own(props);
      const rest = {
        ...given,
        children: inSentence(children) ? <span>{children}</span> : children,
      };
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
      const { href, ...rest } = own(props);
      // A name for a place in the text, and not a link.
      if (href === undefined) return <a {...rest} />;
      if (leaves(href)) return <Link external externalLabel={say.external} {...rest} href={href} />;
      return <A {...rest} href={href} />;
    },

    pre({ node, children, ...props }: ComponentProps<"pre"> & Extra) {
      if (
        !isValidElement<{ className?: string; children?: ReactNode; metastring?: string }>(children)
      )
        return <pre {...props}>{children}</pre>;
      const { className, children: inner, metastring } = children.props;
      // Astro gives a component its content in a way that only Astro can read.
      if (typeof children.type !== "string" && inner === undefined)
        return <pre {...props}>{children}</pre>;
      const text = typeof inner === "string" ? inner : undefined;
      const language = /language-(\S+)/.exec(className ?? "")?.[1];
      const block = fence(text ?? "\n\n", language, node?.children?.[0]?.data?.meta ?? metastring);
      const copy = (what: string) => (
        <CopyButton
          value=""
          done={say.copied}
          failed={say.failed}
          aria-label={`${say.copy} ${what}`}
        >
          {say.copy}
        </CopyButton>
      );
      if (block.command !== undefined)
        return <Command command={block.command} copy={copy(block.command)} />;
      const { code, lang, name } = block;
      const ariaLabel = name ?? say.code;
      // Another plugin has colored it already.
      if (text === undefined)
        return (
          <div className={codeStyles.root}>
            {name && (
              <div className={codeStyles.head}>
                <span className={codeStyles.name}>{name}</span>
                {copy(name)}
              </div>
            )}
            <pre className={codeStyles.body} role="group" aria-label={ariaLabel} tabIndex={0}>
              <code data-fp-copy-source="">{inner}</code>
            </pre>
          </div>
        );
      return (
        <Code
          name={name}
          aria-label={ariaLabel}
          copy={Boolean(name)}
          words={say}
          code={code}
          lang={lang}
          highlight={highlight}
        />
      );
    },
  };
}
