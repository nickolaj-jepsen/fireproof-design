import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./section.module.css";

export interface SectionProps extends Omit<ComponentProps<"section">, "title"> {
  /** For links to the section. The id of the title is `<id>-title`, and names the section. */
  id?: string;
  title: ReactNode;
  /** How many things it holds. */
  count?: ReactNode;
  /** One link, a few words or one tool, at the end of the line. */
  end?: ReactNode;
}

/** A part of a page, under a heading and a line. */
export function Section({ id, title, count, end, className, children, ...rest }: SectionProps) {
  const titleId = id && `${id}-title`;
  return (
    <section aria-labelledby={titleId} {...rest} id={id} className={cx(styles.root, className)}>
      <div className={styles.head}>
        <h2 className={styles.title} id={titleId}>
          {title}
        </h2>
        {count !== undefined && count !== null && <span className={styles.count}>{count}</span>}
        {end && <div className={styles.end}>{end}</div>}
      </div>
      {children}
    </section>
  );
}
