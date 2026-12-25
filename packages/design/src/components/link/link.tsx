import type { ComponentProps } from "react";
import { cx, type LinkElement, unless } from "../../lib.ts";
import styles from "./link.module.css";

export interface LinkProps extends ComponentProps<"a"> {
  href: string;
  /** `quiet` has no underline until the pointer is on it. For a list of links. */
  variant?: "underline" | "quiet";
  /** Set for another site. Adds the icon, and says it to a screen reader. */
  external?: boolean;
  /** What a screen reader says for the icon. */
  externalLabel?: string;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

/** Goes to another page. */
export function Link({
  variant,
  external,
  externalLabel = "external site",
  rel,
  className,
  children,
  link: A = "a",
  ...rest
}: LinkProps) {
  return (
    <A
      {...rest}
      className={cx(styles.root, className)}
      data-variant={unless("underline", variant)}
      rel={external ? cx("external", rel) : rel}
    >
      {children}
      {external && <span className="fp-visually-hidden">{`, ${externalLabel}`}</span>}
    </A>
  );
}
