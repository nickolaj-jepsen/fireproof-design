import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { failures, roles, themeJson, tokensCss } from "../scripts/tokens.ts";

/** What `fireproof.theme` held in ~/nixos/modules/base/theme.nix on 2026-12-25. */
const NIXOS = {
  bg: "1C1B1A",
  bgAlt: "282726",
  fg: "DAD8CE",
  fgAlt: "B7B5AC",
  muted: "878580",
  ui: "343331",
  uiAlt: "403E3C",
  black: "100F0F",
  white: "DAD8CE",
  whiteAlt: "F2F0E5",
  accent: "CF6A4C",
  accentContainer: "6B3528",
  red: "D14D41",
  redAlt: "AF3029",
  orange: "DA702C",
  orangeAlt: "BC5215",
  yellow: "D0A215",
  yellowAlt: "AD8301",
  green: "879A39",
  greenAlt: "66800B",
  cyan: "3AA99F",
  cyanAlt: "24837B",
  blue: "4385BE",
  blueAlt: "205EA6",
  purple: "8B7EC8",
  purpleAlt: "5E409D",
  magenta: "CE5D97",
  magentaAlt: "A02F6F",
};

describe("colors", () => {
  test("every role is readable where it says it is, in both themes", () => {
    expect(failures()).toEqual([]);
  });

  test("a role that misses its contrast is reported", () => {
    const text = roles().find((r) => r.name === "text-quiet");
    if (!text) throw new Error("text-quiet is gone");
    const weak = { ...text, contrast: [{ on: "bg", min: 4.5, ratio: { light: 4.6, dark: 3 } }] };
    expect(failures([weak])).toEqual(["text-quiet on bg is 3.00:1 in dark, and needs 4.5:1"]);
  });
});

describe("theme.json", () => {
  const file = readFileSync(join(import.meta.dirname, "../theme.json"), "utf8");

  test("is up to date (run `pnpm tokens`)", () => {
    expect(file).toBe(themeJson());
  });

  test("keeps the dark colors ~/nixos has today", () => {
    const { dark } = JSON.parse(file) as { dark: { colors: typeof NIXOS; ansi: string[] } };
    expect(dark.colors).toEqual(NIXOS);
    const c = NIXOS;
    const normal = [
      c.black,
      c.redAlt,
      c.greenAlt,
      c.yellowAlt,
      c.blueAlt,
      c.magentaAlt,
      c.cyanAlt,
      c.fg,
    ];
    const bright = [c.muted, c.red, c.green, c.yellow, c.blue, c.magenta, c.cyan, c.whiteAlt];
    expect(dark.ansi).toEqual([...normal, ...bright]);
  });
});

test("the compact and phone steps only change tokens that exist", () => {
  const css = tokensCss();
  const root = css.slice(0, css.indexOf("@media"));
  const all = new Set([...css.matchAll(/(--fp-[\w-]+):/g)].map((m) => m[1]));
  for (const property of all) expect(root).toContain(`${property}:`);
});
