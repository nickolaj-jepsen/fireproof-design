import { Children, type ComponentProps, type ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./steps.module.css";

type Far =
  | {
      /** How much is done, while it runs. It fills up the line above the steps. Leave it out when nothing runs. */
      value?: undefined;
      max?: number;
      barLabel?: string;
    }
  | {
      value: number;
      /** How much there is. */
      max: number;
      /** What a screen reader calls that line, such as "Checks done". */
      barLabel: string;
    };
export type StepsProps = ComponentProps<"div"> & Far;

/** What was done, one step at a time. */
export function Steps({ value, max, barLabel, className, children, ...rest }: StepsProps) {
  return (
    <div {...rest} className={cx(styles.root, className)}>
      {value !== undefined && (
        <progress className={styles.bar} value={value} max={max} aria-label={barLabel} />
      )}
      {children}
    </div>
  );
}

/** Whether there is something to draw. A condition leaves `false` behind, and a map over nothing an empty list. */
const some = (it: ReactNode): boolean => Children.toArray(it).length > 0;

const ending = (end: ReactNode): ReactNode =>
  some(end) && (
    <>
      {" "}
      <span className={styles.end}>{end}</span>
    </>
  );

export interface StepProps extends Omit<ComponentProps<"details">, "name" | "children"> {
  /** What was done, or to what: a file, a command. */
  name: ReactNode;
  /** How it went, in a word or a number, or a `State` when it needs someone. */
  end?: ReactNode;
  /** The lines it gave. Without them there is nothing to open. */
  children?: ReactNode;
}

/** One step. Set `open` on the one that runs, or that needs someone. */
export function Step({ name, end, open, className, children, ...rest }: StepProps) {
  const words = (
    <>
      <span className={styles.name}>{name}</span>
      {ending(end)}
    </>
  );
  if (!some(children))
    return (
      <div {...(rest as ComponentProps<"div">)} className={cx(styles.step, className)}>
        <div className={styles.head}>{words}</div>
      </div>
    );
  return (
    <details {...rest} open={open} className={cx(styles.step, className)}>
      <summary className={styles.head}>{words}</summary>
      <ul role="list" className={styles.lines}>
        {children}
      </ul>
    </details>
  );
}

export interface StepLineProps extends ComponentProps<"li"> {
  /** A number or a word at the end of the line. */
  end?: ReactNode;
}

/** A line that a step gave. */
export function StepLine({ end, children, ...rest }: StepLineProps) {
  return (
    <li {...rest}>
      <span>{children}</span>
      {ending(end)}
    </li>
  );
}
