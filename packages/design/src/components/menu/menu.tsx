import type { ComponentProps, ReactNode } from "react";
import { cx, type LinkElement } from "../../lib.ts";
import { Button, type ButtonProps } from "../button/button.tsx";
import { Icon, type IconName } from "../icon/icon.tsx";
import { Scripts } from "../scripts/scripts.tsx";
import styles from "./menu.module.css";

export interface MenuProps extends Omit<ComponentProps<"div">, "id"> {
  /** What ties the button to the list. Every menu on a page needs one of its own. */
  id: string;
  /** What the button says. Leave it out only when the button is your own: it names the menu in `popoverTarget`. */
  label?: string;
  /** How the button looks. `icon` hides the label. */
  variant?: ButtonProps["variant"];
  /** The icon of the button. An arrow down unless set. */
  icon?: IconName;
}

/** A button, and the short list of actions it opens. The items stand in a `MenuGroup`. */
export function Menu({
  label,
  variant,
  icon = "chevron-down",
  className,
  children,
  ...rest
}: MenuProps) {
  const list = (
    <div popover="auto" {...rest} className={cx(styles.root, className)}>
      {children}
      <Scripts />
    </div>
  );
  if (label === undefined) return list;
  return (
    <>
      {variant === "icon" ? (
        <Button variant="icon" icon={icon} title={label} popoverTarget={rest.id}>
          {label}
        </Button>
      ) : (
        <Button variant={variant} popoverTarget={rest.id}>
          {label} <Icon name={icon} />
        </Button>
      )}
      {list}
    </>
  );
}

/** The list in a menu, with items that belong together. There is a hairline between 2 groups. */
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

/** One action, in a `MenuGroup`. The shared script closes the menu when it is chosen. */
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
        <button type="button" {...rest} className={name}>
          {content}
        </button>
      )}
    </li>
  );
}
