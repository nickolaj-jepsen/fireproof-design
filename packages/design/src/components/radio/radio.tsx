import type { ComponentProps, ReactNode } from "react";
import { cx, type Named } from "../../lib.ts";
import styles from "./radio.module.css";

interface Own extends Omit<ComponentProps<"input">, "type"> {
  /** The same for every radio of one question, so that only one of them can be chosen. */
  name: string;
  /** The answer. */
  children?: ReactNode;
  /** What it means, or what it costs, under the text. */
  hint?: ReactNode;
}
export type RadioProps = Own & Named;

/**
 * One of a few. Put them in a `FieldSet`, which holds the question. `className` and `style` go on the label
 * around it, everything else on the input.
 */
export function Radio({ hint, className, style, children, ...rest }: RadioProps) {
  return (
    <label className={cx(styles.root, className)} style={style}>
      <input {...rest} type="radio" />
      {children}
      {hint && <span className={styles.hint}>{hint}</span>}
    </label>
  );
}
