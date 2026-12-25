import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx } from "../../lib.ts";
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
  /** The other cells: `ListText`, `ListEnd`, a state, buttons. */
  children?: ReactNode;
}

export function ListRow({ name, href, code, className, children, ...rest }: ListRowProps) {
  const label = code && href !== undefined ? <code>{name}</code> : name;
  const Name = code && href === undefined ? "code" : "span";
  return (
    <li {...rest} className={cx(styles.row, className)}>
      {href === undefined ? (
        <Name className={styles.name}>{label}</Name>
      ) : (
        <a className={styles.name} href={href}>
          {label}
        </a>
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
