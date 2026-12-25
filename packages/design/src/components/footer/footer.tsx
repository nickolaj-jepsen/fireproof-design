import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./footer.module.css";

export interface FooterProps extends ComponentProps<"footer"> {
  /** Links that matter on every page, each an `a`. */
  links?: ReactNode;
  /** What a screen reader calls the links. */
  navLabel?: string;
  /** The place for the theme picker. */
  end?: ReactNode;
  /** A line of small text. */
  children?: ReactNode;
}

/** Ends a page. */
export function Footer({
  links,
  navLabel = "Footer",
  end,
  className,
  children,
  ...rest
}: FooterProps) {
  return (
    <footer {...rest} className={cx(styles.root, className)}>
      {links && (
        <nav className={styles.links} aria-label={navLabel}>
          {links}
        </nav>
      )}
      {children && <p className={styles.text}>{children}</p>}
      {end && <div className={styles.end}>{end}</div>}
    </footer>
  );
}
