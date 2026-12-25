import type { ComponentProps } from "react";
import { type Current, currentAs, cx, type LinkElement } from "../../lib.ts";
import styles from "./breadcrumbs.module.css";

export interface BreadcrumbsProps extends ComponentProps<"nav"> {
  /** What a screen reader calls it. */
  label?: string;
}

/** Where the page is on the site. Put a `Breadcrumb` in it for each step, from the top down. */
export function Breadcrumbs({
  label = "Breadcrumbs",
  className,
  children,
  ...rest
}: BreadcrumbsProps) {
  return (
    <nav aria-label={label} {...rest} className={cx(styles.root, className)}>
      <ol role="list">{children}</ol>
    </nav>
  );
}

export interface BreadcrumbProps extends ComponentProps<"a"> {
  /** This is the page the reader is on. Without an `href` it is, unless set. */
  current?: Current;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

/** One step. */
export function Breadcrumb({
  href,
  current = href === undefined,
  link: A = "a",
  ...rest
}: BreadcrumbProps) {
  const now = currentAs("page", current);
  return (
    <li>
      {href === undefined ? (
        <span aria-current={now} {...(rest as ComponentProps<"span">)} />
      ) : (
        <A aria-current={now} {...rest} href={href} />
      )}
    </li>
  );
}
