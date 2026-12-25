import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./item.module.css";

export interface ItemProps extends Omit<ComponentProps<"li">, "children"> {
  name: ReactNode;
  /** Where it goes. The whole item is the target. */
  href?: string;
  /** A sentence about it. */
  text?: ReactNode;
  /** Short facts under the name: a state, a project, a date. Give each its own element. */
  details?: ReactNode;
  /** Buttons for this one item. */
  actions?: ReactNode;
  /** `card` when each one stands alone, on a page without panels. */
  variant?: "plain" | "card";
}

/** One thing with a name and a line of details under it. */
export function Item({
  name,
  href,
  text,
  details,
  actions,
  variant,
  className,
  ...rest
}: ItemProps) {
  return (
    <li {...rest} className={cx(styles.root, className)} data-variant={unless("plain", variant)}>
      {href === undefined ? (
        <span className={styles.name}>{name}</span>
      ) : (
        <a className={styles.name} href={href}>
          {name}
        </a>
      )}
      {text && <p className={styles.text}>{text}</p>}
      {details && <div className={styles.details}>{details}</div>}
      {actions && <div className={styles.actions}>{actions}</div>}
    </li>
  );
}

export interface ItemListProps extends ComponentProps<"ul"> {
  /** The least a detail takes, such as `7rem`, so that details line up from one item to the next. */
  detail?: string;
}

export function ItemList({ detail, className, style, ...rest }: ItemListProps) {
  const width = detail ? ({ "--fp-item-detail": detail } as CSSProperties) : undefined;
  return (
    <ul
      role="list"
      {...rest}
      className={cx(styles.list, className)}
      style={width ? { ...width, ...style } : style}
    />
  );
}
