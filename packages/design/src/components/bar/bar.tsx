import type { ComponentProps, CSSProperties } from "react";
import type { Amount } from "../../chart.ts";
import { cx } from "../../lib.ts";
import styles from "./bar.module.css";

export interface BarProps extends Omit<ComponentProps<"span">, "children"> {
  /** The number of this row. `null` where nobody counted. */
  value: Amount;
  /** What a bar as wide as the row stands for. The same in every row, and 100 unless set. */
  max?: number;
  /** An earlier value. A mark stands at it, with a thin line from the bar. */
  before?: Amount;
}

/** A bar on the line under a row, for comparing the rows. The number has to stand in the row as well. */
export function Bar({ value, max, before, className, style, ...rest }: BarProps) {
  const own = {
    "--fp-bar-value": value,
    "--fp-bar-max": max,
    "--fp-bar-before": before,
  } as CSSProperties;
  return (
    <span
      {...rest}
      className={cx(styles.root, className)}
      style={{ ...own, ...style }}
      aria-hidden="true"
    />
  );
}
