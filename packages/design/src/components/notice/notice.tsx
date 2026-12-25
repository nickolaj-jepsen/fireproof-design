import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./notice.module.css";

export interface NoticeProps extends Omit<ComponentProps<"div">, "title"> {
  /** The color of the line. Without it the notice is a plain aside. */
  tone?: "info" | "success" | "warning" | "danger";
  title?: ReactNode;
  /** What the reader can do about it: underlined buttons or links. */
  actions?: ReactNode;
}

/** Says something the reader should know before going on. */
export function Notice({ tone, title, actions, className, children, ...rest }: NoticeProps) {
  return (
    <div {...rest} className={cx(styles.root, className)} data-tone={tone}>
      {title && <p className={styles.title}>{title}</p>}
      {children}
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
