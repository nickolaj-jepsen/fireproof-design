import type { ComponentProps, ReactNode } from "react";
import { cx, metaOf } from "../../lib.ts";
import styles from "./intro.module.css";

export interface IntroProps extends Omit<ComponentProps<"header">, "title" | "children"> {
  title: ReactNode;
  /** Set for a title that is typed, such as a package or a command. */
  code?: boolean;
  /** 1 or 2 sentences that say what this is. */
  lead?: ReactNode;
  /** Short facts: a state, a version, a date. A list of texts, or an element for each. */
  meta?: ReactNode;
  /** What the page is for: an `Action`, and underlined buttons beside it. */
  actions?: ReactNode;
  /** The `Breadcrumbs`, above the title. */
  breadcrumbs?: ReactNode;
}

/** Opens a page: its title, a sentence about it, and the first thing to do. */
export function Intro({
  title,
  code,
  lead,
  meta,
  actions,
  breadcrumbs,
  className,
  ...rest
}: IntroProps) {
  const facts = metaOf(meta);
  return (
    <header {...rest} className={cx(styles.root, className)}>
      {breadcrumbs}
      <h1 className={styles.title}>{code ? <code>{title}</code> : title}</h1>
      {lead && <p className={styles.lead}>{lead}</p>}
      {facts && <div className={styles.meta}>{facts}</div>}
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>
  );
}
