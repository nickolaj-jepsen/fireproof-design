import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { Amount } from "../../chart.ts";
import { type Announced, type Current, currentAs, cx, type LinkElement } from "../../lib.ts";
import { State } from "../state/state.tsx";
import { Table } from "../table/table.tsx";
import { every, type TimelineTime, WORDS } from "./scale.ts";
import styles from "./timeline.module.css";

export type { TimelineTime };

export type TimelineProps = Omit<ComponentProps<"div">, "children"> & {
  /** How long the run took, or has been going. In seconds, or any other unit that the rest is in as well. */
  max: number;
  /** The times under the steps: `{ at: 0, text: "0 min" }, { at: 60, text: "1" }`. 3 to 7 of them, from 0 and evenly apart. */
  scale: readonly TimelineTime[];
  /** The word over the names. "Step" unless set. */
  stepHead?: ReactNode;
  /** The word over when they started. "Start" unless set. */
  startHead?: ReactNode;
  /** The word over how long they took. "Took" unless set. */
  tookHead?: ReactNode;
  /** Set for it to scroll inside itself under this width. */
  minWidth?: string;
  /** A `TimelineStep` for each, in the order they started. */
  children: ReactNode;
} & (
    | (Announced & { caption?: undefined })
    | { /** Which run it is, and how long it took in all. */ caption: ReactNode }
  );

/** Where the time of one run went, and what ran at the same time. */
export function Timeline({
  max,
  scale,
  stepHead = "Step",
  startHead = "Start",
  tookHead = "Took",
  className,
  style,
  children,
  ...rest
}: TimelineProps) {
  const own = { "--fp-timeline-max": max, "--fp-timeline-every": every(scale) } as CSSProperties;
  return (
    <Table {...rest} className={cx(styles.root, className)} style={{ ...own, ...style }}>
      <thead>
        <tr>
          <th scope="col">{stepHead}</th>
          <th scope="col" data-align="end">
            {startHead}
          </th>
          <th scope="col" data-align="end">
            {tookHead}
          </th>
        </tr>
      </thead>
      <tbody>{children}</tbody>
      {scale.length > 0 && (
        <tfoot aria-hidden="true">
          <tr>
            <td className={styles.scale} colSpan={3}>
              {scale.map(({ at, text }) => (
                <span key={at} style={{ "--fp-timeline-at": at } as CSSProperties}>
                  {text}
                </span>
              ))}
            </td>
          </tr>
        </tfoot>
      )}
    </Table>
  );
}

export interface TimelineStepProps extends Omit<ComponentProps<"tr">, "children"> {
  /** What it did, in a few words. Each step has another name. */
  name: ReactNode;
  /** When it started, counted from the start of the run. `null` when it hasn't yet. */
  start: Amount;
  /** How long it took, or how long it has been going. `null` when it hasn't started. */
  took: Amount;
  /** When it started, in words: "3:36". */
  startText: ReactNode;
  /** How long it took, in words: "1:28". */
  tookText: ReactNode;
  /** For a step that didn't simply end. `waiting` is for one that waits for a person. */
  state?: "failed" | "running" | "waiting";
  /** The word for the state. "Failed", "Running" or "Needs review" unless set. */
  stateText?: ReactNode;
  /** Where the step is shown. The whole row is the target. */
  href?: string;
  /** Set for the one that is open beside the table. */
  current?: Current;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

/** One step, in `Timeline`. */
export function TimelineStep({
  name,
  start,
  took,
  startText,
  tookText,
  state,
  stateText,
  href,
  current,
  style,
  link: A = "a",
  ...rest
}: TimelineStepProps) {
  const own = { "--fp-timeline-start": start, "--fp-timeline-took": took } as CSSProperties;
  const words = (
    <>
      <span className={styles.name}>{name}</span>
      {state && (
        <>
          {" "}
          <State state={state}>{stateText ?? WORDS[state]}</State>
        </>
      )}
    </>
  );
  return (
    <tr
      {...rest}
      style={{ ...own, ...style }}
      data-state={state}
      aria-current={currentAs("true", current)}
    >
      <th scope="row">{href === undefined ? words : <A href={href}>{words}</A>}</th>
      <td data-align="end">{startText}</td>
      <td data-align="end">{tookText}</td>
    </tr>
  );
}
