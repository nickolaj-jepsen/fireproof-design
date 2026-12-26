import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import { ContentsScript } from "../../scripts/react/contents.tsx";
import styles from "./contents.module.css";

export interface Heading {
  /** 2 for an `h2`. Anything deeper than the first level goes under the heading before it. */
  depth: number;
  /** The id of the heading in the page. */
  slug: string;
  text: ReactNode;
}

export interface ContentsProps extends Omit<ComponentProps<"nav">, "children"> {
  /** The headings in the order of the page, as a Markdown tool gives them. */
  headings: readonly Heading[];
  /** "On this page" unless set. */
  label?: string;
}

const link = ({ slug, text }: Heading): ReactNode => (
  <a className={styles.link} href={`#${slug}`} suppressHydrationWarning>
    {text}
  </a>
);

/** The headings of a page. The shared script marks the one the reader is at. */
export function Contents({ headings, label = "On this page", className, ...rest }: ContentsProps) {
  const top = Math.min(...headings.map((h) => h.depth));
  const groups: { heading: Heading; under: Heading[] }[] = [];
  for (const heading of headings) {
    const last = groups.at(-1);
    if (heading.depth > top && last) last.under.push(heading);
    else groups.push({ heading, under: [] });
  }
  return (
    <nav
      suppressHydrationWarning
      aria-label={label}
      data-fp-contents=""
      {...rest}
      className={cx(styles.root, className)}
    >
      <ContentsScript />
      <p className={styles.title} aria-hidden="true">
        {label}
      </p>
      <ul role="list">
        {groups.map(({ heading, under }) => (
          <li key={heading.slug}>
            {link(heading)}
            {under.length > 0 && (
              <ul role="list">
                {under.map((h) => (
                  <li key={h.slug}>{link(h)}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
