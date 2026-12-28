import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { rolesTs, roles } from "../scripts/tokens.ts";
import { contrast } from "../src/contrast.ts";
import { ROLES, type Role } from "../src/roles.ts";
import { type Seeds, themeFrom } from "../src/theme-from.ts";

const rules = roles();
/** The pairs of a theme that miss the contrast that the tokens ask for. */
function unreadable({ vars }: ReturnType<typeof themeFrom>): string[] {
  const of = (name: string): string => vars[`--fp-${name as Role}`];
  return rules.flatMap((role) =>
    role.contrast
      .filter(({ on, min }) => contrast(of(role.name), of(on)) < min)
      .map(({ on }) => `${role.name} ${of(role.name)} on ${on} ${of(on)}`),
  );
}

/** The same colors in every run. */
function* colors(count: number): Generator<Seeds> {
  let seed = 7;
  const next = (): string => {
    seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
    return `#${((seed >>> 4) & 0xffffff).toString(16).padStart(6, "0")}`;
  };
  for (let i = 0; i < count; i++) yield { bg: next(), text: next(), accent: next() };
}

test("src/roles.ts is up to date (run `pnpm tokens`)", () => {
  expect(readFileSync(join(import.meta.dirname, "../src/roles.ts"), "utf8")).toBe(rolesTs());
});

describe("themeFrom", () => {
  test.each(["light", "dark"] as const)("gives the %s theme for its own 3 colors", (theme) => {
    const own = ROLES[theme];
    const made = themeFrom({ bg: own.bg, text: own.text, accent: own["accent-ink"] });
    expect(made.theme).toBe(theme);
    for (const role of rules)
      expect(made.vars[`--fp-${role.name as Role}`]).toBe(role.value[theme]);
  });

  test.each(["light", "dark"] as const)(
    "stays next to the %s theme for a color next to its own",
    (theme) => {
      const own = ROLES[theme];
      const { vars } = themeFrom({ bg: own.bg, text: own.text, accent: "#4385BE" });
      const off = (Object.keys(own) as Role[]).filter((role) => {
        if (role.includes("accent")) return false;
        const [a, b] = [own[role], vars[`--fp-${role}`]].map((c) =>
          [1, 3, 5].map((at) => Number.parseInt(c.slice(at, at + 2), 16)),
        ) as [number[], number[]];
        return a.some((c, i) => Math.abs(c - (b[i] as number)) > 6);
      });
      expect(off).toEqual([]);
    },
  );

  test("keeps every pair readable, whatever the colors are", () => {
    const extremes: Seeds[] = [
      { bg: "#777777", text: "#777777", accent: "#777777" },
      { bg: "#000000", text: "#000000", accent: "#000000" },
      { bg: "#FFFFFF", text: "#FFFFFF", accent: "#FFFFFF" },
      { bg: "#767676", text: "#FFFFFF", accent: "#808080" },
      { bg: "#FFFF00", text: "#00FFFF", accent: "#FF00FF" },
    ];
    const failed = [...extremes, ...colors(1000)].flatMap((seeds) =>
      unreadable(themeFrom(seeds)).map((pair) => `${JSON.stringify(seeds)}: ${pair}`),
    );
    expect(failed).toEqual([]);
  });

  test("leaves the 3 colors alone where they can be read", () => {
    const { theme, vars } = themeFrom({ bg: "#2e3440", text: " eceff4 ", accent: "#88C0D0" });
    expect(theme).toBe("dark");
    expect(vars).toMatchObject({
      "--fp-bg": "#2E3440",
      "--fp-text": "#ECEFF4",
      "--fp-accent": "#88C0D0",
      "--fp-accent-ink": "#88C0D0",
    });
  });

  test("steps up for a reader who asks for more contrast", () => {
    const seeds = { bg: "#fdf6e3", text: "#586e75", accent: "#cb4b16" };
    const { vars } = themeFrom(seeds);
    const more = themeFrom(seeds, { contrast: "more" });
    expect(more.vars["--fp-text-soft"]).toBe(vars["--fp-text"]);
    expect(more.vars["--fp-rule"]).toBe(vars["--fp-rule-control"]);
    expect(unreadable(more)).toEqual([]);
  });

  test("says what is wrong with a color it can't read", () => {
    expect(() => themeFrom({ bg: "white", text: "#000", accent: "#f00" })).toThrow(/white/);
  });
});
