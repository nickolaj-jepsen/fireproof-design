import type { ComponentProps, ReactNode } from "react";
import { cx, isThere, keep, keepChecked, type Named } from "../../lib.ts";
import styles from "./checkbox.module.css";

interface Own extends Omit<ComponentProps<"input">, "type"> {
  /** What checking it means. */
  children?: ReactNode;
  /** How many things it stands for, such as in a list of filters. It stands at the end of the row. */
  count?: ReactNode;
  /** What to know before checking it, under the text. */
  hint?: ReactNode;
  /** What is wrong and how to fix it. It marks the box as wrong as well. */
  error?: ReactNode;
  /** Some of what it stands for is checked. HTML can't say it, so it needs React in the browser. */
  indeterminate?: boolean;
}
export type CheckboxProps = Own & Named;

/**
 * Yes or no, or any number from a short list. `className` and `style` go on the label around it, everything else on
 * the input.
 */
export function Checkbox({
  count,
  hint,
  error,
  className,
  style,
  children,
  indeterminate,
  ...rest
}: CheckboxProps) {
  return (
    <label
      {...(indeterminate === undefined ? keepChecked(rest) : some(indeterminate, rest.checked))}
      className={cx(styles.root, className)}
      style={style}
    >
      <input aria-invalid={error ? true : undefined} {...rest} type="checkbox" />
      {children}
      {isThere(count) && (
        <>
          {" "}
          <span className={styles.count}>{count}</span>
        </>
      )}
      {error && <span className={styles.error}>{error}</span>}
      {hint && <span className={styles.hint}>{hint}</span>}
    </label>
  );
}

/** The browser takes "some of them" away at a click, also when your state says no to it. */
const some = (indeterminate: boolean, checked: boolean | undefined) => {
  const put = keep<HTMLInputElement>((input) => {
    if (checked !== undefined) input.checked = checked;
    input.indeterminate = indeterminate;
  });
  return {
    ref: (label: HTMLLabelElement | null) => {
      const undo = put(label);
      const input = label?.querySelector("input");
      const again = (): void => void (input && (input.indeterminate = indeterminate));
      if (checked !== undefined) input?.addEventListener("change", again);
      return () => {
        input?.removeEventListener("change", again);
        if (typeof undo === "function") undo();
      };
    },
  };
};
