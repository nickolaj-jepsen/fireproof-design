import { describe, expect, test } from "vitest";
import { line, most, short, strokes } from "../src/chart.ts";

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

  test("a number is no longer than it has to be", () => {
    expect(short(33.333_33)).toBe(33.33);
    expect(short(50)).toBe(50);
  });
});
