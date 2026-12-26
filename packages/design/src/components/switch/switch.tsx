import type { ComponentProps, ReactNode } from "react";
import { cx, keepChecked, unless, type Named } from "../../lib.ts";
import styles from "./switch.module.css";

interface Own extends Omit<ComponentProps<"input">, "type" | "role"> {
  /** What is on when it is on. */
  children?: ReactNode;
  /** What to know before turning it on, under the text. */
  hint?: ReactNode;
  /** `row` for a page of settings: the text at the start, the switch at the end, a hairline under it. */
  layout?: "inline" | "row";
}
export type SwitchProps = Own & Named;

// Safari takes the input for a switch by this attribute. It is not in the types yet.
const native = { switch: "" };

/**
 * On or off, and it happens at once. `className` and `style` go on the label around it, everything else on
 * the input.
 */
export function Switch({ hint, layout, className, style, children, ...rest }: SwitchProps) {
  return (
    <label
      {...keepChecked(rest)}
      className={cx(styles.root, className)}
      style={style}
      data-layout={unless("inline", layout)}
    >
      <input {...rest} {...native} type="checkbox" role="switch" />
      {children}
      {hint && <span className={styles.hint}>{hint}</span>}
    </label>
  );
}
