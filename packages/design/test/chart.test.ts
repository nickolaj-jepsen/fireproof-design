import { describe, expect, test } from "vitest";
import { apart, line, lines, most, short, strokes, trend } from "../src/chart.ts";
import { every } from "../src/components/timeline/scale.ts";

describe("what charts are drawn from", () => {
  test("the most is never 0, and leaves out what isn't known", () => {
    expect(most([3, null, 41, undefined, 17])).toBe(41);
    expect(most([0, 0])).toBe(1);
    expect(most([])).toBe(1);
  });

  test("a stroke stands in the middle of its share, from the bottom up", () => {
    expect(strokes([1, 2], 2)).toBe("M25 100V50M75 100V0");
    expect(strokes([1, null, 0], 1)).toBe("M16.67 100V0M83.33 100V100");
  });

  test("a line goes from edge to edge, and stops where nobody counted", () => {
    expect(line([0, 5, 10], 10)).toBe("M0 100L50 50L100 0");
    expect(line([0, null, 10, 5], 10)).toBe("M0 100M66.67 0L100 50");
    expect(line([4], 8)).toBe("M0 50");
  });

  test("what is over the top stays in the drawing", () => {
    expect(line([12, -3], 10)).toBe("M0 0L100 100");
  });

  test("a share of nothing is not known, and leaves the others as they are", () => {
    expect(most([10, 0 / 0, 2.5, 1 / 0])).toBe(10);
    expect(line([3, 0 / 0, 6], 6)).toBe("M0 50M100 0");
    expect(trend([3, 0 / 0, 6])).toEqual(["M16.67 100V50", "M83.33 100V0"]);
  });

  test("a number is no longer than it has to be", () => {
    expect(short(33.333_33)).toBe(33.33);
    expect(short(50)).toBe(50);
  });
});

describe("where the names of lines go", () => {
  /** Where each name ends up, in lines of text from the top. */
  const places = (ends: number[], height = 7) =>
    apart(ends, height).map((shift, i) => (ends[i] ?? 0) + shift);
  const closest = (at: number[]) => {
    const sorted = at.toSorted((a, b) => a - b);
    return Math.min(...sorted.slice(1).map((one, i) => one - (sorted[i] ?? 0)));
  };

  test("they stay level with their lines when there is room", () => {
    expect(apart([0, 2, 5], 7)).toEqual([0, 0, 0]);
    expect(apart([3], 7)).toEqual([0]);
    expect(apart([], 7)).toEqual([]);
  });

  test("2 that would touch both move, by the same", () => {
    expect(apart([3, 3.5], 7)).toEqual([-0.25, 0.25]);
  });

  test("one that is almost level is level", () => {
    expect(apart([3, 3.9], 7)).toEqual([0, 0.1]);
  });

  test("they push on what they are moved against", () => {
    expect(places([2, 3, 3, 3])).toEqual([1.25, 2.25, 3.25, 4.25]);
  });

  test("none touch, all keep their order, and none leave the drawing", () => {
    for (let n = 0; n < 500; n += 1) {
      // The same every time, and spread over the whole height.
      const ends = [1, 2, 3, 4].map((k) => ((n * k * 7919) % 701) / 100);
      const at = places(ends);
      expect(closest(at)).toBeGreaterThan(0.998);
      expect(Math.min(...at)).toBeGreaterThan(-0.001);
      expect(Math.max(...at)).toBeLessThan(7.335);
      for (const [i, a] of ends.entries())
        for (const [k, b] of ends.entries()) if (a < b) expect(at[i]).toBeLessThan(at[k] ?? 0);
    }
  });

  test("with no room for all of them, they start at the top", () => {
    expect(places([1, 1, 1, 1], 2)).toEqual([0, 1, 2, 3]);
  });
});

describe("what lines are drawn from", () => {
  const one = (values: (number | null)[], more = {}) => ({ name: "A", values, text: "", ...more });

  test("the first has the first color, and the rest is gray", () => {
    const { max, drawn } = lines(
      [one([1, 2]), one([4, 2]), one([1, 1], { rest: true })],
      undefined,
      7,
    );
    expect(max).toBe(4);
    expect(drawn.map(({ color }) => color)).toEqual(["1", "2", "rest"]);
    expect(drawn.map(({ path }) => path)).toEqual(["M0 75L100 50", "M0 0L100 50", "M0 75L100 75"]);
    expect(drawn.map(({ end }) => end)).toEqual([100, 100, 100]);
  });

  test("a color of its own wins over the place in the list", () => {
    const { drawn } = lines([one([1], { color: 3 }), one([1]), one([1], { rest: true })], 1, 7);
    expect(drawn.map(({ color }) => color)).toEqual(["3", "2", "rest"]);
  });

  test("one that is shorter ends before the others", () => {
    const [short, nulls] = lines([one([1, 2]), one([1, 2, null]), one([1, 2, 3])], 3, 7).drawn;
    expect(short).toMatchObject({ end: 50, value: 2, path: "M0 66.67L50 33.33" });
    expect(nulls).toMatchObject({ end: 50, value: 2, path: "M0 66.67L50 33.33" });
  });

  test("a point alone still shows", () => {
    expect(lines([one([1, null, 2, 1])], 2, 7).drawn[0]?.path).toBe("M0 50h0M66.67 0L100 50");
    expect(lines([one([1])], 2, 7).drawn[0]).toMatchObject({ path: "M0 50h0", end: 0 });
  });

  test("a mark is where its value is, and not there when nobody counted", () => {
    const [seen, missing] = lines(
      [
        one([1, 5, 2], { mark: { at: 1, text: 5 } }),
        one([1, null, 2], { mark: { at: 1, text: "" } }),
      ],
      undefined,
      7,
    ).drawn;
    expect(seen?.mark).toEqual({ x: 50, value: 5, text: 5 });
    expect(missing?.mark).toBeUndefined();
  });

  test("nothing at all is a drawing too", () => {
    expect(lines([], undefined, 7)).toEqual({ max: 1, drawn: [] });
    expect(lines([one([null, null])], 0, 7).drawn[0]).toMatchObject({ path: "", end: undefined });
    expect(lines([one([])], undefined, 7).drawn[0]).toMatchObject({ path: "", value: 0 });
  });

  test("more than 4 lines, or lines without names, are refused", () => {
    const five = Array.from({ length: 5 }, () => one([1]));
    expect(() => lines(five, undefined, 7)).toThrow(/at most 4 lines, and got 5.*`rest`/);
    expect(() => lines([one([1]), { values: [1], text: 1 }], undefined, 7)).toThrow(/needs a name/);
    expect(lines([{ values: [1], text: 1 }], undefined, 7).drawn).toHaveLength(1);
  });
});

describe("the marks on the lines of a timeline", () => {
  const at = (...times: number[]) => every(times.map((time) => ({ at: time, text: "" })));

  test("are as far apart as the times, in any unit", () => {
    expect(at(0, 60, 120)).toBe(60);
    expect(at(0, 1 / 3, 2 / 3, 1)).toBe(0.333_333);
    expect(at(0, 1 / 12, 2 / 12, 3 / 12)).toBe(0.083_333);
    expect(at(0, 0.125, 0.25)).toBe(0.125);
  });

  test("are left out when they would stand beside the times", () => {
    expect(at(0, 60, 90)).toBeUndefined();
    expect(at(10, 70, 130)).toBeUndefined();
    expect(at(0)).toBeUndefined();
    expect(at()).toBeUndefined();
  });
});
