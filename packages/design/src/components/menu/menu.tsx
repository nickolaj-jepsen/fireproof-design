import type { ComponentProps, ReactNode } from "react";
import { cx, type LinkElement } from "../../lib.ts";
import { Icon, type IconName } from "../icon/icon.tsx";
import styles from "./menu.module.css";

export interface MenuProps extends ComponentProps<"div"> {
  /** What the button that opens it names in `popoverTarget`. */
  id: string;
}

/** A short list of actions that a button opens. Put it right after the button. */
export function Menu({ className, ...rest }: MenuProps) {
  return <div popover="auto" {...rest} className={cx(styles.root, className)} />;
}

/** Items that belong together. There is a hairline between two groups. */
export function MenuGroup({ className, ...rest }: ComponentProps<"ul">) {
  return <ul role="list" {...rest} className={cx(styles.group, className)} />;
}

interface Own {
  icon?: IconName;
  children: ReactNode;
}
type AsButton = Omit<ComponentProps<"button">, keyof Own> & { href?: undefined; link?: undefined };
type AsLink = Omit<ComponentProps<"a">, keyof Own> & {
  href: string;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
};
export type MenuItemProps = Own & (AsButton | AsLink);

/** One action. With the id of the menu as its `popoverTarget`, choosing it closes the menu. */
export function MenuItem({ icon, className, children, link: A = "a", ...rest }: MenuItemProps) {
  const name = cx(styles.item, className);
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {children}
    </>
  );
  return (
    <li>
      {rest.href !== undefined ? (
        <A {...rest} className={name}>
          {content}
        </A>
      ) : (
        <button
          type="button"
          popoverTargetAction={"popoverTarget" in rest ? "hide" : undefined}
          {...rest}
          className={name}
        >
          {content}
        </button>
      )}
    </li>
  );
}
