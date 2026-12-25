import type { ComponentProps } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./select.module.css";

export interface SelectProps extends Omit<ComponentProps<"select">, "multiple" | "size"> {
  /** `underline` on reading pages with few controls. */
  variant?: "frame" | "underline";
}

/**
 * One of many known answers. Its children are `<option>`s. `className` and `style` go on the element around it,
 * everything else on the select.
 */
export function Select({ variant, className, style, ...rest }: SelectProps) {
  return (
    <span
      className={cx(styles.root, className)}
      style={style}
      data-variant={unless("frame", variant)}
    >
      <select {...rest} />
    </span>
  );
}
