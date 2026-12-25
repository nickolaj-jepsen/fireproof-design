import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./details.module.css";

export interface DetailsProps extends ComponentProps<"details"> {
  /** What is inside, in a few words. It is always visible. */
  summary: ReactNode;
}

/** Keeps something out of the way until the reader opens it. */
export function Details({ summary, className, children, ...rest }: DetailsProps) {
  return (
    <details {...rest} className={cx(styles.root, className)}>
      <summary className={styles.summary}>{summary}</summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
