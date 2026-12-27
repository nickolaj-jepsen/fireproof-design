/** What the charts work out in the same way in React and in Astro. Someone who writes HTML does the same by hand. */

/** A value, or nothing where nobody counted. */
export type Amount = number | null | undefined;

const known = (value: Amount): value is number => typeof value === "number";

/** As short as it can be in a path or a custom property: 2 decimals are finer than a pixel. */
export const short = (value: number): number => Math.round(value * 100) / 100;

/** What the others are drawn against. Never 0, because everything is divided by it. */
export const most = (values: readonly Amount[]): number =>
  Math.max(0, ...values.filter(known)) || 1;

/** How far down a value is in a drawing of 100 by 100. What is over the top is drawn at the top. */
const down = (value: number, max: number): number =>
  short(100 - (Math.min(Math.max(value, 0), max) / max) * 100);

/** An upright stroke for each value, in the middle of its share of the width. One that isn't known leaves a gap. */
export const strokes = (values: readonly Amount[], max: number): string =>
  values
    .map((value, i) =>
      known(value) ? `M${short(((i + 0.5) / values.length) * 100)} 100V${down(value, max)}` : "",
    )
    .join("");

/** One line through the values, from edge to edge. It stops where a value isn't known, and goes on after it. */
export function line(values: readonly Amount[], max: number): string {
  let path = "";
  let on = false;
  for (const [i, value] of values.entries()) {
    if (known(value)) {
      const x = values.length > 1 ? short((i / (values.length - 1)) * 100) : 0;
      path += `${on ? "L" : "M"}${x} ${down(value, max)}`;
    }
    on = known(value);
  }
  return path;
}
