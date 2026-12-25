import type { ComponentProps, ReactNode } from "react";
import { cx, type Named } from "../../lib.ts";
import styles from "./checkbox.module.css";

interface Own extends Omit<ComponentProps<"input">, "type"> {
  /** What checking it means. */
  children?: ReactNode;
  /** What to know before checking it, under the text. */
  hint?: ReactNode;
}
export type CheckboxProps = Own & Named;

/**
 * Yes or no, or any number from a short list. `className` and `style` go on the label around it, everything else on
 * the input.
 */
export function Checkbox({ hint, className, style, children, ...rest }: CheckboxProps) {
  return (
    <label className={cx(styles.root, className)} style={style}>
      <input {...rest} type="checkbox" />
      {children}
      {hint && <span className={styles.hint}>{hint}</span>}
    </label>
  );
}
