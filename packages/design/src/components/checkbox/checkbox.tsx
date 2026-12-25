import type { ComponentProps, ReactNode } from "react";
import { after, cx, keepChecked, type Named } from "../../lib.ts";
import styles from "./checkbox.module.css";

interface Own extends Omit<ComponentProps<"input">, "type"> {
  /** What checking it means. */
  children?: ReactNode;
  /** What to know before checking it, under the text. */
  hint?: ReactNode;
  /** Some of what it stands for is checked. HTML can't say it, so it needs React in the browser. */
  indeterminate?: boolean;
}
export type CheckboxProps = Own & Named;

/**
 * Yes or no, or any number from a short list. `className` and `style` go on the label around it, everything else on
 * the input.
 */
export function Checkbox({
  hint,
  className,
  style,
  children,
  indeterminate,
  ref,
  ...rest
}: CheckboxProps) {
  return (
    <label className={cx(styles.root, className)} style={style}>
      <input
        {...rest}
        {...(indeterminate === undefined
          ? keepChecked({ ...rest, ref })
          : {
              ref: after(
                keepChecked({ ...rest, ref }).ref,
                (input) => void (input.indeterminate = indeterminate),
              ),
            })}
        type="checkbox"
      />
      {children}
      {hint && <span className={styles.hint}>{hint}</span>}
    </label>
  );
}
