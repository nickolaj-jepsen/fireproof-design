import { type ComponentProps, type ReactNode, useId } from "react";
import { cx, type LinkElement } from "../../lib.ts";
import { Button, type ButtonProps } from "../button/button.tsx";
import { Icon, type IconName } from "../icon/icon.tsx";
import { CommandsScript } from "../../scripts/react/commands.tsx";
import styles from "./menu.module.css";

interface Own extends Omit<ComponentProps<"div">, "id"> {
  /** How the button looks. `icon` hides the label. */
  variant?: ButtonProps["variant"];
  /** The icon of the button. An arrow down unless set. */
  icon?: IconName;
}
export type MenuProps = Own &
  (
    | {
        /** What the button says. `id` is made up unless set. */
        label: string;
        id?: string;
      }
    | {
        /** What ties your own button to the list, in `popoverTarget`. */
        id: string;
        label?: undefined;
      }
  );

/** A button, and the short list of actions it opens. Put `MenuItem`s inside. */
export function Menu({
  id: given,
  label,
  variant,
  icon = "chevron-down",
  className,
  children,
  ...rest
}: MenuProps) {
  const made = useId();
  const id = given ?? `menu${made}`;
  const list = (
    <div
      popover="auto"
      suppressHydrationWarning
      {...rest}
      id={id}
      className={cx(styles.root, className)}
    >
      <ul role="list">{children}</ul>
      <CommandsScript />
    </div>
  );
  if (label === undefined) return list;
  return (
    <>
      {variant === "icon" ? (
        <Button variant="icon" icon={icon} title={label} popoverTarget={id}>
          {label}
        </Button>
      ) : (
        <Button variant={variant} popoverTarget={id}>
          {label} <Icon name={icon} />
        </Button>
      )}
      {list}
    </>
  );
}

interface ItemOwn {
  icon?: IconName;
  /** Draws a hairline above this item, such as before a destructive action. */
  divider?: boolean;
  children: ReactNode;
}
type AsButton = Omit<ComponentProps<"button">, keyof ItemOwn> & {
  href?: undefined;
  link?: undefined;
};
type AsLink = Omit<ComponentProps<"a">, keyof ItemOwn> & {
  href: string;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
};
export type MenuItemProps = ItemOwn & (AsButton | AsLink);

/** One action in a `Menu`. The shared script closes the menu when it is chosen. */
export function MenuItem({
  icon,
  divider,
  className,
  children,
  link: A = "a",
  ...rest
}: MenuItemProps) {
  const name = cx(styles.item, className);
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {children}
    </>
  );
  return (
    <li data-divider={divider ? "" : undefined}>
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
