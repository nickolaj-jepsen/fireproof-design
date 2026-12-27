/** What the timeline works out in the same way in React and in Astro. */
import { short } from "../../chart.ts";

/** One of the times under the steps. */
export interface TimelineTime {
  /** Counted from the start of the run, in the unit of `max`. */
  at: number;
  /** How it is written: "0 min", "1", "2". Only the first needs its unit. */
  text: string;
}

/** How far apart the times are, for the marks on the line of each row. Nothing when that isn't the same everywhere. */
export function every(scale: readonly TimelineTime[]): number | undefined {
  const [first, second] = scale;
  if (!first || !second) return undefined;
  const step = short(second.at - first.at);
  // Something else than whole steps from 0 would put the marks beside the times.
  return step > 0 && scale.every(({ at }) => Number.isInteger(short(at / step))) ? step : undefined;
}

/** The word for a state, unless the page has another one. */
export const WORDS = { failed: "Failed", running: "Running", waiting: "Needs review" };
