import { Children, type ComponentProps, type ReactNode } from "react";
import { type Announced, cx, unless } from "../../lib.ts";
import styles from "./runs.module.css";

/** How a run ended. `waiting` is for one that waits for a person, and `off` for one that was skipped. */
export type RunsState = "passed" | "failed" | "waiting" | "running" | "off";

export type RunsStripProps = Omit<ComponentProps<"span">, "children"> & {
  /** The oldest first, and no more than fit. */
  runs: readonly RunsState[];
} & (Announced | { /** Where the words beside it say the same. */ "aria-hidden": true | "true" });

/** Only the ticks, for a table. It needs a name of its own, such as "28 of the last 30 runs passed. Failed: Dec 16, Dec 17". */
export function RunsStrip({ runs, className, ...rest }: RunsStripProps) {
  return (
    <span
      role={rest["aria-hidden"] ? undefined : "img"}
      {...rest}
      className={cx(styles.strip, className)}
    >
      {runs.map((run, i) => (
        <i key={i} data-state={unless("passed", run)} />
      ))}
    </span>
  );
}

export interface RunsKeyProps extends ComponentProps<"div"> {
  /** Which of the ticks it is about. */
  state: Exclude<RunsState, "passed">;
  /** The word for it, such as "Failed". */
  label: ReactNode;
  /** A link to each of those runs, with commas between them. A date or a number each, which stays on one line. */
  children: ReactNode;
}

/** Says what one kind of tick means, and which runs those are. For `Runs`. */
export function RunsKey({ state, label, children, ...rest }: RunsKeyProps) {
  return (
    <div {...rest} data-state={state}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export interface RunsProps extends Omit<ComponentProps<"div">, "title"> {
  /** The name of the job. */
  title: ReactNode;
  /** The level of the title in the page. 3 unless set. */
  level?: 2 | 3 | 4 | 5;
  /** A `State` at the end of the line, for how it is right now. */
  status?: ReactNode;
  /** How many of them passed, in a sentence. The strip is only for the eye. */
  text: ReactNode;
  /** The oldest first, and no more than fit. Without any, there is no strip. */
  runs: readonly RunsState[];
  /** When the first of them was. */
  start: ReactNode;
  /** When the last of them was. */
  end: ReactNode;
  /** A `RunsKey` for each kind of run that didn't pass. */
  children?: ReactNode;
}

/** How the last runs of a job ended. */
export function Runs({
  title,
  level = 3,
  status,
  text,
  runs,
  start,
  end,
  className,
  children,
  ...rest
}: RunsProps) {
  const Title = `h${level}` as const;
  return (
    <div {...rest} className={cx(styles.root, className)}>
      <div className={styles.head}>
        <Title className={styles.title}>{title}</Title>
        {status}
      </div>
      <p className={styles.text}>{text}</p>
      {runs.length > 0 && (
        <>
          <RunsStrip runs={runs} aria-hidden="true" />
          <div className={styles.dates}>
            <span>{start}</span>
            <span>{end}</span>
          </div>
        </>
      )}
      {/* When all went well, every key is a condition that left nothing. */}
      {Children.toArray(children).length > 0 && <dl className={styles.key}>{children}</dl>}
    </div>
  );
}
