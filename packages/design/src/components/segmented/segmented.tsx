import type { ComponentProps, ReactNode } from "react";
import { type Current, currentAs, cx, type LinkElement, unless } from "../../lib.ts";
import styles from "./segmented.module.css";

interface Own {
  /** `underline` drops the frame, for a bar that already has one or a page with few controls. */
  variant?: "frame" | "underline";
}
export interface SegmentedProps extends ComponentProps<"div">, Own {
  /** What is being chosen, for a screen reader. Leave it out in a `FieldSet`, which says it already. */
  label?: string;
}

/** 2 to 5 choices side by side, one of them chosen. */
export function Segmented({ label, variant, className, ...rest }: SegmentedProps) {
  return (
    <div
      role={label && "radiogroup"}
      aria-label={label}
      {...rest}
      className={cx(styles.root, className)}
      data-variant={unless("frame", variant)}
    />
  );
}

export interface SegmentedOptionProps extends Omit<ComponentProps<"input">, "type"> {
  /** The same for every option, so that only one of them can be chosen. */
  name: string;
  value: string;
  children: ReactNode;
}

/** One choice, as a radio. `className` and `style` go on the label around it, everything else on the input. */
export function SegmentedOption({ className, style, children, ...rest }: SegmentedOptionProps) {
  return (
    <label className={cx(styles.item, className)} style={style}>
      <input {...rest} type="radio" />
      {children}
    </label>
  );
}

export interface SegmentedNavProps extends ComponentProps<"nav">, Own {
  /** What the links switch between, for a screen reader. */
  label: string;
}

/** The same, for views that each have an address of their own. */
export function SegmentedNav({ label, variant, className, ...rest }: SegmentedNavProps) {
  return (
    <nav
      aria-label={label}
      {...rest}
      className={cx(styles.root, className)}
      data-variant={unless("frame", variant)}
    />
  );
}

export interface SegmentedLinkProps extends ComponentProps<"a"> {
  href: string;
  /** This is the view the reader is on. */
  current?: Current;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

/** One view. */
export function SegmentedLink({ current, className, link: A = "a", ...rest }: SegmentedLinkProps) {
  return (
    <A aria-current={currentAs("page", current)} {...rest} className={cx(styles.item, className)} />
  );
}
