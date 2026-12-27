import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { type Current, currentAs, cx, type LinkElement, metaOf, unless } from "../../lib.ts";
import styles from "./item.module.css";

export interface ItemProps extends Omit<ComponentProps<"li">, "children"> {
  name: ReactNode;
  /** Where it goes. The whole item is the target. */
  href?: string;
  /** A sentence about it. */
  text?: ReactNode;
  /** Short facts under the name: a state, a project, a date. A list of texts, or an element for each. */
  meta?: ReactNode;
  /** Set for the one that is open beside the list. */
  current?: Current;
  /** Buttons for this one item. */
  actions?: ReactNode;
  /** `card` when each one stands alone, on a page without panels. */
  variant?: "plain" | "card";
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

/** One thing with a name and a line of facts under it. */
export function Item({
  name,
  href,
  text,
  meta,
  actions,
  current,
  variant,
  className,
  link: A = "a",
  ...rest
}: ItemProps) {
  const mark = currentAs("true", current);
  const facts = metaOf(meta);
  return (
    <li
      suppressHydrationWarning
      {...rest}
      className={cx(styles.root, className)}
      data-variant={unless("plain", variant)}
    >
      {href === undefined ? (
        <span className={styles.name} aria-current={mark}>
          {name}
        </span>
      ) : (
        <A className={styles.name} href={href} aria-current={mark}>
          {name}
        </A>
      )}
      {text && <p className={styles.text}>{text}</p>}
      {facts && <div className={styles.meta}>{facts}</div>}
      {actions && <div className={styles.actions}>{actions}</div>}
    </li>
  );
}

export interface ItemListProps extends ComponentProps<"ul"> {
  /** The least width of each fact, such as `7rem`, so that they line up from one item to the next. */
  metaWidth?: string;
}

export function ItemList({ metaWidth, className, style, ...rest }: ItemListProps) {
  const width = metaWidth ? ({ "--fp-item-meta": metaWidth } as CSSProperties) : undefined;
  return (
    <ul
      suppressHydrationWarning
      role="list"
      {...rest}
      className={cx(styles.list, className)}
      style={width ? { ...width, ...style } : style}
    />
  );
}
