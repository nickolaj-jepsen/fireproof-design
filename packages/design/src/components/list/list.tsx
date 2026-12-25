import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { type Current, currentAs, cx, type LinkElement } from "../../lib.ts";
import styles from "./list.module.css";

export interface ListProps extends ComponentProps<"ul"> {
  /** Grid tracks, one per cell of a row. Name, text and one short cell unless set. */
  columns?: string;
}

/** Things of one kind, a line each. */
export function List({ columns, className, style, ...rest }: ListProps) {
  const tracks = columns ? ({ "--fp-list-columns": columns } as CSSProperties) : undefined;
  return (
    <ul
      suppressHydrationWarning
      role="list"
      {...rest}
      className={cx(styles.root, className)}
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
  /** The other cells: `ListText`, `ListEnd`, a state, buttons. */
  children?: ReactNode;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

export function ListRow({
  name,
  href,
  code,
  current,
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
      {children}
    </li>
  );
}

/** A few words about it. In a narrow list they go under the name. */
export function ListText({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx(styles.text, className)} />;
}

/** A count, a size or a date, at the end of the row. */
export function ListEnd({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx(styles.end, className)} />;
}
