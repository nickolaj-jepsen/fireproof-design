import type { ComponentProps, CSSProperties } from "react";
import { trend } from "../../chart.ts";
import { type Announced, cx } from "../../lib.ts";
import styles from "./trend.module.css";

interface Own extends Omit<ComponentProps<"svg">, "values" | "max" | "children"> {
  /** The oldest first. The last one is the number beside it. `null` is for a time when nobody counted. */
  values: readonly (number | null)[];
  /** What a column as tall as the text stands for. Give the same to all that are compared. The largest value unless set. */
  max?: number;
}
export type TrendProps = Own &
  (Announced | { /** When the words around it say the same. */ "aria-hidden": true | "true" });

/** Which way a number goes, in a drawing the size of a word. */
export function Trend({ values, max, className, style, ...rest }: TrendProps) {
  if (!values.length) return null;
  const [before, last] = trend(values, max);
  return (
    <svg
      role={rest["aria-hidden"] ? undefined : "img"}
      {...rest}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={cx(styles.root, className)}
      style={{ "--fp-trend-count": values.length, ...style } as CSSProperties}
    >
      <path d={before} />
      <path className={styles.last} d={last} />
    </svg>
  );
}
