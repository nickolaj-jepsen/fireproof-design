import type { ComponentProps, ReactNode } from "react";
import { cx, type LinkElement, unless } from "../../lib.ts";
import styles from "./masthead.module.css";

export interface MastheadProps extends ComponentProps<"header"> {
  /** The name of the site. */
  name: ReactNode;
  /** The front page. */
  href?: string;
  /** Goes before the name, in place of the bar. */
  logo?: ReactNode;
  /** What a screen reader calls the links. */
  navLabel?: string;
  /** One tool for the whole site, such as a search field or an icon button. */
  end?: ReactNode;
  /** The words of the link that skips to the content. */
  skip?: string;
  /** The id of the main content, where that link goes. */
  main?: string;
  /** `static` lets it scroll away, on a page with a bar of its own. */
  position?: "sticky" | "static";
  /** Links to the main parts, each an `a`. Set `aria-current` on the one the reader is in. */
  children?: ReactNode;
  /** Draws the link of the name, such as the one of your router. */
  link?: LinkElement;
}

/** The bar at the top of every page. */
export function Masthead({
  name,
  href = "/",
  logo,
  navLabel = "Site",
  end,
  skip = "Skip to content",
  main = "main",
  position,
  link: A = "a",
  className,
  children,
  ...rest
}: MastheadProps) {
  return (
    <header
      {...rest}
      className={cx(styles.root, className)}
      data-position={unless("sticky", position)}
    >
      <a className={styles.skip} href={`#${main}`}>
        {skip}
      </a>
      <A className={styles.brand} href={href}>
        {logo ?? <span className={styles.mark} />}
        {name}
      </A>
      {children && (
        <nav className={styles.nav} aria-label={navLabel}>
          {children}
        </nav>
      )}
      {end && <div className={styles.end}>{end}</div>}
    </header>
  );
}
