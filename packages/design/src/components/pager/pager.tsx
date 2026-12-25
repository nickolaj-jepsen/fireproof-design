import type { ComponentProps, ReactNode } from "react";
import { cx, type LinkElement } from "../../lib.ts";
import { Icon } from "../icon/icon.tsx";
import styles from "./pager.module.css";

export interface PagerProps extends ComponentProps<"nav"> {
  /** What the series is of, such as "Printed parts". A screen reader says it, and it is not shown. */
  label: string;
}

/** The way to the previous and the next page of a series. */
export function Pager({ label, className, ...rest }: PagerProps) {
  return <nav aria-label={label} {...rest} className={cx(styles.root, className)} />;
}

export interface PagerLinkProps extends ComponentProps<"a"> {
  rel: "prev" | "next";
  href: string;
  /** The word for the direction. "Previous" or "Next" unless set. */
  label?: ReactNode;
  /** The title of the page it goes to. */
  children: ReactNode;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

export function PagerLink({ label, link: A = "a", className, children, ...rest }: PagerLinkProps) {
  const next = rest.rel === "next";
  return (
    <A {...rest} className={cx(styles.link, className)}>
      <span className={styles.label}>
        {!next && <Icon name="arrow-left" />}
        {label ?? (next ? "Next" : "Previous")}
        {next && <Icon name="arrow-right" />}
      </span>
      <span className={styles.title}>{children}</span>
    </A>
  );
}
