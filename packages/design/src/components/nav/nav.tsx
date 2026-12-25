import type { ComponentProps, ReactNode } from "react";
import { type Current, currentAs, cx, type LinkElement } from "../../lib.ts";
import styles from "./nav.module.css";

export interface NavProps extends ComponentProps<"nav"> {
  /** What the list is of, such as "Plugins". A screen reader says it, and it is not shown. */
  label: string;
}

/** Links to the pages of a site or a section, one under the other. */
export function Nav({ label, className, children, ...rest }: NavProps) {
  return (
    <nav aria-label={label} {...rest} className={cx(styles.root, className)}>
      <ul role="list">{children}</ul>
    </nav>
  );
}

export interface NavGroupProps extends Omit<ComponentProps<"li">, "title" | "children"> {
  /** What the links have in common. */
  title: ReactNode;
  children: ReactNode;
}

export function NavGroup({ title, className, children, ...rest }: NavGroupProps) {
  return (
    <li {...rest} className={cx(styles.group, className)}>
      <span className={styles.title}>{title}</span>
      <ul role="list">{children}</ul>
    </li>
  );
}

export interface NavLinkProps extends ComponentProps<"a"> {
  href: string;
  /** How many there are, or a version. It stands at the end. */
  count?: ReactNode;
  /** This is the page being read. "true" when that page isn't in the list and is under this one. */
  current?: Current;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

export function NavLink({
  count,
  current,
  link: A = "a",
  className,
  children,
  ...rest
}: NavLinkProps) {
  return (
    <li>
      <A aria-current={currentAs("page", current)} {...rest} className={cx(styles.link, className)}>
        {children}
        {count !== undefined && (
          <>
            {" "}
            <span className={styles.count}>{count}</span>
          </>
        )}
      </A>
    </li>
  );
}
