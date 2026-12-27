import type { ComponentProps, ReactNode } from "react";
import { type Announced, type Current, currentAs, cx, type LinkElement } from "../../lib.ts";
import { Icon, type IconName } from "../icon/icon.tsx";
import { MarksScript } from "../../scripts/react/marks.tsx";
import styles from "./nav.module.css";

/** Say what the links are of, such as "Plugins". */
export type NavProps = ComponentProps<"nav"> & Announced;

/** Links to the pages of a site or a section, one under the other. */
export function Nav({ className, children, ...rest }: NavProps) {
  return (
    <nav {...rest} className={cx(styles.root, className)}>
      <ul role="list">{children}</ul>
      <MarksScript />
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
  /** Before the word. Give one to every link in the list, or to none. */
  icon?: IconName;
  /** How many there are, or a version. It stands at the end. */
  count?: ReactNode;
  /** This is the page being read. "true" when that page isn't in the list and is under this one. */
  current?: Current;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

export function NavLink({
  icon,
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
        {icon && <Icon name={icon} />}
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
