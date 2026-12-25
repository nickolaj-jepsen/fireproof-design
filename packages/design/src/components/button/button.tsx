import type { ComponentProps, ReactNode } from "react";
import { cx, unless } from "../../lib.ts";
import { Icon, type IconName } from "../icon/icon.tsx";
import styles from "./button.module.css";

export interface ButtonStyle {
  /**
   * `frame` for most actions, `primary` for the one a form or dialog is for, `underline` inside rows and
   * notices, `icon` for a well-known icon on its own.
   */
  variant?: "frame" | "primary" | "underline" | "icon";
}
interface Own extends ButtonStyle {
  icon?: IconName;
  /** The label. With `variant="icon"` it is hidden, and a screen reader still says it. */
  children: ReactNode;
}
type AsButton = Own & Omit<ComponentProps<"button">, keyof Own> & { href?: undefined };
type AsLink = Own & Omit<ComponentProps<"a">, keyof Own> & { href: string };
export type ButtonProps = AsButton | AsLink;

/** The attributes of a button, for an element of your own such as a router's link. */
export const buttonProps = ({ variant, className }: ButtonStyle & { className?: string } = {}) => ({
  className: cx(styles.root, className),
  "data-variant": unless("frame", variant),
});

/** Runs an action, or goes somewhere when it has an `href`. */
export function Button({ variant, icon, className, children, ...rest }: ButtonProps) {
  const style = buttonProps({ variant, className });
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {variant === "icon" ? <span className="fp-visually-hidden">{children}</span> : children}
    </>
  );
  if (rest.href !== undefined) {
    return (
      <a {...(rest as ComponentProps<"a">)} {...style}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...(rest as ComponentProps<"button">)} {...style}>
      {content}
    </button>
  );
}
