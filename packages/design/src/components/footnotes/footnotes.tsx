import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./footnotes.module.css";

export interface FootnoteRefProps extends Omit<ComponentProps<"sup">, "id" | "children"> {
  /** The id of the note. The number's own id is `<note>-ref`. */
  note: string;
  /** Which number it has in the list. */
  n: number;
  /** What a screen reader says in place of the bare number. "Note" and the number, unless set. */
  "aria-label"?: string;
}

/** The number in the text. Put it right after the word or the period, with no space. */
export function FootnoteRef({
  note,
  n,
  "aria-label": label = `Note ${n}`,
  className,
  ...rest
}: FootnoteRefProps) {
  return (
    <sup {...rest} className={cx(styles.ref, className)}>
      <a id={`${note}-ref`} href={`#${note}`} aria-label={label}>
        {n}
      </a>
    </sup>
  );
}

export interface FootnotesProps extends Omit<ComponentProps<"section">, "title"> {
  /** The heading. Only a screen reader says it. "Footnotes" unless set. */
  title?: ReactNode;
}

/** The notes at the end of the text. */
export function Footnotes({
  id = "footnotes",
  title = "Footnotes",
  className,
  children,
  ...rest
}: FootnotesProps) {
  return (
    <section
      aria-labelledby={`${id}-label`}
      {...rest}
      id={id}
      className={cx(styles.root, className)}
    >
      <h2 className="fp-visually-hidden" id={`${id}-label`}>
        {title}
      </h2>
      <ol>{children}</ol>
    </section>
  );
}

export interface FootnoteProps extends ComponentProps<"li"> {
  id: string;
  /** What a screen reader says for the arrow. */
  backLabel?: ReactNode;
}

/** One note, with the link back. */
export function Footnote({ id, backLabel = "Back to the text", children, ...rest }: FootnoteProps) {
  return (
    <li {...rest} id={id}>
      {children}
      <a className={styles.back} href={`#${id}-ref`}>
        <span className="fp-visually-hidden">{backLabel}</span>
      </a>
    </li>
  );
}
