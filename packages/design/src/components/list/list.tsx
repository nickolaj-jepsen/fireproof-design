import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { type Current, currentAs, cx, isThere, type LinkElement, unless } from "../../lib.ts";
import styles from "./list.module.css";

export interface ListProps extends ComponentProps<"ul"> {
  /** `stack` puts a state and a text under the name, for a list beside what it opens. */
  layout?: "row" | "stack";
  /** Grid tracks, one per cell of the fullest row. They follow from what is in the rows unless set. */
  columns?: string;
}

/** Things of one kind, a line each. */
export function List({ layout, columns, className, style, ...rest }: ListProps) {
  const tracks = columns ? ({ "--fp-list-columns": columns } as CSSProperties) : undefined;
  return (
    <ul
      suppressHydrationWarning
      role="list"
      {...rest}
      className={cx(styles.root, className)}
      data-layout={unless("row", layout)}
      style={tracks ? { ...tracks, ...style } : style}
    />
  );
}

export interface ListRowProps extends Omit<ComponentProps<"li">, "children"> {
  name: ReactNode;
  /** Where the row goes. The whole row is the target. */
  href?: string;
  /** Set for a name that is typed, such as a file or a package. */
  code?: boolean;
  /** Set for the one that is open beside the list. */
  current?: Current;
  /** A few words about it. In a narrow list they go under the name. */
  text?: ReactNode;
  /** Other cells, between the text and the end: a state, a bar. */
  children?: ReactNode;
  /** A count, a size or a date, at the end of the row. */
  end?: ReactNode;
  /** Buttons for this one thing, after the end. */
  actions?: ReactNode;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

/** One thing. */
export function ListRow({
  name,
  href,
  code,
  current,
  text,
  end,
  actions,
  className,
  children,
  link: A = "a",
  ...rest
}: ListRowProps) {
  const label = code && href !== undefined ? <code>{name}</code> : name;
  const Name = code && href === undefined ? "code" : "span";
  const mark = currentAs("true", current);
  return (
    <li suppressHydrationWarning {...rest} className={cx(styles.row, className)}>
      {href === undefined ? (
        <Name className={styles.name} aria-current={mark}>
          {label}
        </Name>
      ) : (
        <A className={styles.name} href={href} aria-current={mark}>
          {label}
        </A>
      )}
      {isThere(text) && <span className={styles.text}>{text}</span>}
      {children}
      {isThere(end) && <span className={styles.end}>{end}</span>}
      {actions}
    </li>
  );
}
