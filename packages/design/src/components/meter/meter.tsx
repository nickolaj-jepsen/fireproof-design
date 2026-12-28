import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./meter.module.css";

interface Amounts {
  /** The amount. `null` when nobody counted. */
  value: number | null;
  /** The limit, in the same unit. */
  max: number;
  /** `failed` when the value is over the limit, unless set. `warning` is for close to it. */
  state?: "warning" | "failed";
  /** How many small parts the rule has. 4 unless set, or as many as the `scale`. */
  ticks?: number;
}
const amounts = ({ value, max, ticks }: Amounts, more?: object): CSSProperties =>
  ({
    "--fp-meter-value": value,
    "--fp-meter-max": max,
    "--fp-meter-ticks": ticks,
    ...more,
  }) as CSSProperties;
const stateOf = ({ value, max, state }: Amounts): Amounts["state"] =>
  state ?? (value !== null && value > max ? "failed" : undefined);

export type MeterBarProps = Omit<ComponentProps<"span">, "children"> & Amounts;

/** Only the rule, for a fact, a row or a table where the words say the numbers. */
export function MeterBar({ value, max, state, ticks, className, style, ...rest }: MeterBarProps) {
  const own = { value, max, state, ticks };
  return (
    <span
      {...rest}
      className={cx(styles.bar, className)}
      style={{ ...amounts(own), ...style }}
      aria-hidden="true"
      data-state={stateOf(own)}
    />
  );
}

export interface MeterProps extends Omit<ComponentProps<"div">, "children">, Amounts {
  /** What it is. */
  label: ReactNode;
  /** The number as people read it, such as "$43.10". */
  text: ReactNode;
  /** The words after the number, such as "of $40". */
  limit?: ReactNode;
  /** How that is, in words: a `State` such as "$3.10 over". */
  status?: ReactNode;
  /** A second amount over the rule, and its words, such as "Even pace $33.55". */
  mark?: { at: number; text: string };
  /** The numbers under the rule, from 0 to the limit and the same distance apart. */
  scale?: readonly string[];
}

/** One amount against its limit. */
export function Meter({
  label,
  text,
  limit,
  status,
  mark,
  scale,
  value,
  max,
  state,
  ticks,
  className,
  style,
  ...rest
}: MeterProps) {
  const own = { value, max, state, ticks };
  const numbers = scale?.length ? scale : undefined;
  const more = {
    "--fp-meter-scale": numbers && numbers.length - 1,
    "--fp-meter-mark": mark?.at,
  };
  return (
    <div
      {...rest}
      className={cx(styles.root, className)}
      style={{ ...amounts(own, more), ...style }}
    >
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>
        <b>{text}</b>
        {(limit || limit === 0) && <> {limit}</>}
      </p>
      {(status || status === 0) && <p className={styles.status}>{status}</p>}
      {mark && <p className={styles.mark}>{mark.text}</p>}
      <span className={styles.bar} aria-hidden="true" data-state={stateOf(own)} />
      {numbers && (
        <p className={styles.scale} aria-hidden="true">
          {numbers.map((number, i) => (
            <span key={i}>{number}</span>
          ))}
        </p>
      )}
    </div>
  );
}
