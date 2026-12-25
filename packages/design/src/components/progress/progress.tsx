import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./progress.module.css";

/** What a screen reader calls it. The `id` is for a `<label>` that names it in `htmlFor`. */
type Named = { "aria-label": string } | { "aria-labelledby": string } | { id: string };
export type ProgressBarProps = ComponentProps<"progress"> & Named;

/** Of nothing there is no part, and the browser would take a `max` of 0 for 1. */
const isKnown = (max: number | string | undefined): boolean => max === undefined || Number(max) > 0;

/** Only the bar, for a table or a row. It needs a name of its own. */
export function ProgressBar({ value, max, className, ...rest }: ProgressBarProps) {
  const amount = isKnown(max) ? { value, max } : {};
  return <progress {...rest} {...amount} className={cx(styles.bar, className)} />;
}

export interface ProgressProps extends Omit<ComponentProps<"div">, "id" | "children"> {
  /** The id of the bar inside. */
  id: string;
  /** What is happening. */
  label: ReactNode;
  /** How much is done. Leave it out while that isn't known. */
  value?: number;
  /** How much there is. 100 unless set. With 0, how far it is counts as not known. */
  max?: number;
  /** How far it is, in words: "18 of 40", "2 minutes left". The percentage unless set. */
  text?: string;
}

/** How far along something is. */
export function Progress({
  id,
  label,
  value,
  max = 100,
  text = value === undefined || !isKnown(max) ? undefined : `${Math.round((value / max) * 100)}%`,
  className,
  ...rest
}: ProgressProps) {
  return (
    <div {...rest} className={cx(styles.root, className)}>
      <label htmlFor={id}>{label}</label>
      {text && <span className={styles.value}>{text}</span>}
      <ProgressBar id={id} value={value} max={max}>
        {text}
      </ProgressBar>
    </div>
  );
}
