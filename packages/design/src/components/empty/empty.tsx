import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./empty.module.css";

export interface EmptyProps extends Omit<ComponentProps<"div">, "title"> {
  /** What isn't here. */
  title: ReactNode;
  /** The one thing that fills it: an underlined button or link. */
  actions?: ReactNode;
  /** What will be here, and how to start. */
  children?: ReactNode;
}

/** Stands where a list would be when there is nothing in it. */
export function Empty({ title, actions, className, children, ...rest }: EmptyProps) {
  return (
    <div {...rest} className={cx(styles.root, className)}>
      <p className={styles.title}>{title}</p>
      {children && <p className={styles.text}>{children}</p>}
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
