import type { ComponentProps, ReactNode } from "react";
import { type Announced, cx, type LinkElement } from "../../lib.ts";
import { Icon } from "../icon/icon.tsx";
import styles from "./pager.module.css";

/** Say what the series is of, such as "Printed parts". */
export type PagerProps = ComponentProps<"nav"> & Announced;

/** The way to the previous and the next page of a series. */
export function Pager({ className, ...rest }: PagerProps) {
  return <nav {...rest} className={cx(styles.root, className)} />;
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
