import type { ComponentProps, ReactNode } from "react";
import { type Announced, cx, type LinkElement } from "../../lib.ts";
import { Icon } from "../icon/icon.tsx";
import styles from "./pager.module.css";

/** One of the two pages. */
export interface PagerPage {
  href: string;
  title: ReactNode;
}
interface Own extends Omit<ComponentProps<"nav">, "children"> {
  /** The page before this one. Nothing on the first page of the series. */
  prev?: PagerPage | false | null;
  /** The page after this one. Nothing on the last page of the series. */
  next?: PagerPage | false | null;
  /** Set for titles that are typed, such as packages. */
  code?: boolean;
  /** The word for the direction. "Previous" unless set. */
  prevLabel?: ReactNode;
  /** The word for the direction. "Next" unless set. */
  nextLabel?: ReactNode;
  /** Draws the links, such as the one of your router. */
  link?: LinkElement;
}
/** Say what the series is of, such as "Printed parts". */
export type PagerProps = Own & Announced;

/** The way to the previous and the next page of a series. Draws nothing when there is neither. */
export function Pager({
  prev,
  next,
  code,
  prevLabel = "Previous",
  nextLabel = "Next",
  link: A = "a",
  className,
  ...rest
}: PagerProps) {
  if (!prev && !next) return null;
  const title = (page: PagerPage) => (
    <span className={styles.title}>{code ? <code>{page.title}</code> : page.title}</span>
  );
  return (
    <nav {...rest} className={cx(styles.root, className)}>
      {prev && (
        <A className={styles.link} rel="prev" href={prev.href}>
          <span className={styles.label}>
            <Icon name="arrow-left" />
            {prevLabel}
          </span>
          {title(prev)}
        </A>
      )}
      {next && (
        <A className={styles.link} rel="next" href={next.href}>
          <span className={styles.label}>
            {nextLabel}
            <Icon name="arrow-right" />
          </span>
          {title(next)}
        </A>
      )}
    </nav>
  );
}
