/** What the timeline works out in the same way in React and in Astro. */
import { short } from "../../chart.ts";

/** One of the times under the steps. */
export interface TimelineTime {
  /** Counted from the start of the run, in the unit of `max`. */
  at: number;
  /** How it is written: "0 min", "1", "2". Only the first needs its unit. */
  text: string;
}

/** How far apart the times are, for the marks on the line of each row. Nothing when they aren't whole steps from 0. */
export function every(scale: readonly TimelineTime[]): number | undefined {
  const [first, second] = scale;
  if (!first || !second) return undefined;
  // Rounded only at the end: a third of an hour is no whole step of 0.33.
  const step = second.at - first.at;
  return step > 0 && scale.every(({ at }) => Number.isInteger(short(at / step)))
    ? Math.round(step * 1e6) / 1e6
    : undefined;
}

/** The word for a state, unless the page has another one. */
export const WORDS = { failed: "Failed", running: "Running", waiting: "Needs review" };
