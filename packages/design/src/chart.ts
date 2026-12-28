/** What the charts work out in the same way in React and in Astro. Someone who writes HTML does the same by hand. */

/** A value, or nothing where nobody counted. */
export type Amount = number | null | undefined;

/** Whether somebody counted. A share of nothing, 0 / 0, isn't known either. */
export const known = (value: Amount): value is number => Number.isFinite(value);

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

/**
 * The 2 paths of a trend: every stroke but the last, and the last one. Something is never drawn as nothing: 7 of the 100 is
 * 1px in the text of a table, where a trend stands.
 */
export function trend(values: readonly Amount[], limit?: number): [string, string] {
  const max = limit && limit > 0 ? limit : most(values);
  const end = values.length - 1;
  const seen = values.map((value) => (value && value > 0 ? Math.max(value, max * 0.07) : value));
  const some = (wanted: (i: number) => boolean): string =>
    strokes(
      seen.map((value, i) => (wanted(i) ? value : null)),
      max,
    );
  return [some((i) => i < end), some((i) => i === end)];
}

/** One day, week or month in `ChartColumns`. */
export interface ChartColumn {
  /** `null` where nobody counted. The line under the columns stops there. */
  value: number | null;
  /** How many of them failed. */
  part?: number | undefined;
  /** What shows while someone points at it, such as `["Dec 8", "33 runs", "11 failed"]`. With a `part`, that comes last. */
  read?: readonly string[] | undefined;
  /** The number over it. Only the highest and the last need one. */
  text?: string | number | undefined;
  /** What stands under it. Only the few that need it: the first, the last, and one that something happened on. */
  date?: string | undefined;
  /** A line under the date, such as "so far". */
  note?: string | undefined;
  /** A line under the date for what failed, in red, such as "11 failed". */
  failed?: string | undefined;
  /** It is still being counted, such as today. */
  open?: boolean | undefined;
  /** The first of a new group, such as a week. */
  apart?: boolean | undefined;
}

/** One line in `ChartLines`. */
export interface ChartSeries {
  /** What it is called. Only a line that is alone can go without, when the title says it. */
  name?: string | undefined;
  /** The oldest first. `null` is for a time when nobody counted, or that is still to come. */
  values: readonly (number | null)[];
  /** The number at its end. */
  text: string | number;
  /** It is there to compare with, such as last week. It is gray. */
  rest?: boolean | undefined;
  /** Which of the 4 colors it has. Its place in the list, unless set. Set it on all of them when lines come and go. */
  color?: 1 | 2 | 3 | 4 | undefined;
  /** The number at one more point of it, such as the highest. `at` counts from 0. */
  mark?: { at: number; text: string | number } | undefined;
}

/**
 * How far to move the names at the ends of lines, so that each has a line of text to itself. `ends` is how far down each
 * line ends, and everything is counted in lines of text. They keep their order, and go no further than they have to.
 */
export function apart(ends: readonly number[], height: number): number[] {
  /** Names that lie against each other move as one: where the first of them goes, and which they are. */
  const groups: { top: number; names: number[] }[] = [];
  for (const [name, end] of [...ends.entries()].toSorted(([, a], [, b]) => a - b)) {
    let group = { top: end, names: [name] };
    for (
      let over = groups.at(-1);
      over && over.top + over.names.length > group.top;
      over = groups.at(-1)
    ) {
      groups.pop();
      const [n, m] = [over.names.length, group.names.length];
      // The middle of where each of them wants to be.
      group = {
        top: (over.top * n + (group.top - n) * m) / (n + m),
        names: [...over.names, ...group.names],
      };
    }
    groups.push(group);
  }

  const moved: number[] = [];
  /** A name may stand a little under the drawing, but not over it. */
  const room = Math.max(0, height + 1 / 3 - (ends.length - 1));
  let before = 0;
  for (const { top, names } of groups) {
    const off = names.map((name, i) => top + i - (ends[name] ?? 0));
    // A line that is almost straight looks like a mistake. The whole group goes along to make it straight.
    const near = off.toSorted((a, b) => Math.abs(a) - Math.abs(b))[0] ?? 0;
    const level = Math.abs(near) < 0.1 ? top - near : top;
    const from = Math.min(Math.max(level - before, 0), room) + before;
    // Finer than elsewhere, so that names that lie against each other are the same number of pixels apart.
    for (const [i, name] of names.entries())
      moved[name] = Math.round((from + i - (ends[name] ?? 0)) * 1000) / 1000;
    before += names.length;
  }
  return moved;
}

/** What `ChartLines` draws, in React and in Astro. `height` is in lines of text. */
export function lines(series: readonly ChartSeries[], limit: number | undefined, height: number) {
  if (series.length > 4)
    throw new Error(
      `ChartLines draws at most 4 lines, and got ${series.length}. Add the smallest up to 1 line with \`rest\`, or give each a Chart of its own with the same \`max\`.`,
    );
  if (series.length > 1 && series.some(({ name }) => !name))
    throw new Error("ChartLines needs a name for each line when there is more than 1.");

  const max = limit && limit > 0 ? limit : most(series.flatMap(({ values }) => values));
  // One that is shorter than the others has not come to the end yet.
  const count = Math.max(...series.map(({ values }) => values.length));
  const at = (i: number): number => (count > 1 ? short((i / (count - 1)) * 100) : 0);
  const last = series.map(({ values }) => values.findLastIndex(known));
  const ends = series.map(({ values }, i) => values[last[i] ?? -1] ?? 0);
  const moved = apart(
    ends.map((value) => (1 - Math.min(Math.max(value, 0), max) / max) * height),
    height,
  );
  return {
    max,
    drawn: series.map(({ name, values, text, rest, color, mark }, i) => {
      const marked = mark && values[mark.at];
      return {
        name,
        text,
        color: rest ? "rest" : `${color ?? i + 1}`,
        // A point with nothing before or after it is a line without a length, or it would not show.
        path: line(
          Array.from({ length: count }, (_, k) => values[k]),
          max,
        ).replaceAll(/(M[^ML]+)(?=M|$)/g, "$1h0"),
        value: ends[i] ?? 0,
        shift: moved[i] || undefined,
        /** How far along it ends. Before 100 when the rest is still to come, and not set when nobody counted at all. */
        end: last[i] === -1 ? undefined : at(last[i] ?? 0),
        mark:
          mark && known(marked) ? { x: at(mark.at), value: marked, text: mark.text } : undefined,
      };
    }),
  };
}
