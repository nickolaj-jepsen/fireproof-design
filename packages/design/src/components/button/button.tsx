import type { ComponentProps, ReactNode } from "react";
import { cx, type LinkElement, unless } from "../../lib.ts";
import { Icon, type IconName } from "../icon/icon.tsx";
import styles from "./button.module.css";

type Variant = "frame" | "primary" | "underline";
/** The icon can only be left out where the label shows. */
type Look = { variant?: Variant; icon?: IconName } | { variant?: Variant | "icon"; icon: IconName };
type Own = Look & {
  /**
   * `frame` for most actions, `primary` for the one a form or dialog is for, `underline` in the rows of a
   * list and in notices, `icon` for a well-known icon on its own.
   */
  variant?: Variant | "icon";
  /** The label. With `variant="icon"` it is hidden, and a screen reader still says it. */
  children: ReactNode;
};
/** A command does nothing without the id of what it is for, except `close` and `request-close` inside a dialog. */
type Command =
  | { command?: undefined }
  | { command: "close" | "request-close"; commandfor?: string }
  | { command: NonNullable<ComponentProps<"button">["command"]>; commandfor: string };
type AsButton = Omit<ComponentProps<"button">, "children" | "command"> &
  Command & { href?: undefined; link?: undefined };
type AsLink = Omit<ComponentProps<"a">, "children"> & {
  href: string;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
};
export type ButtonProps = Own & (AsButton | AsLink);

/** Runs an action, or goes somewhere when it has an `href`. */
export function Button({
  variant,
  icon,
  className,
  children,
  link: A = "a",
  ...rest
}: ButtonProps) {
  const style = {
    className: cx(styles.root, className),
    "data-variant": unless("frame", variant),
  };
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {variant === "icon" ? <span className="fp-visually-hidden">{children}</span> : children}
    </>
  );
  if (rest.href !== undefined) {
    return (
      <A {...rest} {...style}>
        {content}
      </A>
    );
  }
  return (
    <button type="button" {...rest} {...style}>
      {content}
    </button>
  );
}
