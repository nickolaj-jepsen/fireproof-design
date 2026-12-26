import { existsSync, globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { ACCENTS, apca, failures, roles, themeJson, tokensCss } from "../scripts/tokens.ts";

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
    const weak = {
      ...text,
      contrast: [
        { on: "bg", min: 4.5, ratio: { light: 4.6, dark: 3 }, apca: { light: 60, dark: -40 } },
      ],
    };
    expect(failures([weak])).toEqual(["text-quiet on bg is 3.00:1 in dark, and needs 4.5:1"]);
  });

  test("APCA contrast distinguishes polarity and matches reference bounds", () => {
    expect(apca("#000000", "#FFFFFF")).toBeCloseTo(106, 0);
    expect(apca("#FFFFFF", "#000000")).toBeCloseTo(-108, 0);
    expect(apca("#808080", "#808080")).toBe(0);
    for (const role of roles()) {
      for (const pair of role.contrast) {
        expect(pair.apca.light).toBeTypeOf("number");
        expect(pair.apca.dark).toBeTypeOf("number");
      }
    }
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

test("reduced motion and high contrast preferences override the expected tokens", () => {
  const css = tokensCss();
  expect(css).toMatch(
    /@media \(prefers-reduced-motion: reduce\)\s*\{\s*:root\s*\{\s*--fp-fade: 0s;/,
  );
  expect(css).toMatch(/@media \(prefers-contrast: more\)\s*\{\s*:root,\s*\[data-theme\]\s*\{/);
  for (const prop of [
    "--fp-text:",
    "--fp-text-soft:",
    "--fp-text-quiet:",
    "--fp-rule:",
    "--fp-rule-strong:",
    "--fp-rule-control:",
  ])
    expect(css.slice(css.indexOf("@media (prefers-contrast: more)"))).toContain(prop);
});

test("accent presets override the accent roles in tokens.css", () => {
  const css = tokensCss();
  for (const preset of ACCENTS) {
    expect(css).toContain(`[data-accent="${preset.name}"]`);
    expect(css).toContain(`--fp-accent: ${preset.accent};`);
  }
});

describe("DTCG 2025.10 structure", () => {
  const TOKENS = join(import.meta.dirname, "../tokens");
  const VALID_TYPES = new Set([
    "color",
    "dimension",
    "fontFamily",
    "fontWeight",
    "duration",
    "cubicBezier",
    "number",
  ]);
  const RESERVED = new Set([
    "$value",
    "$type",
    "$description",
    "$extensions",
    "$deprecated",
    "$schema",
  ]);

  function checkNode(
    node: Record<string, unknown>,
    path: string[],
    inheritedType: string,
    file: string,
  ) {
    const ownType = typeof node.$type === "string" ? node.$type : inheritedType;
    if (node.$type !== undefined)
      expect(VALID_TYPES.has(ownType), `${file}: ${path.join(".")}`).toBe(true);
    const hasValue = "$value" in node;
    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith("$")) {
        expect(RESERVED.has(key), `${file}: unexpected key ${key}`).toBe(true);
        continue;
      }
      expect(hasValue, `${file}: ${path.join(".")} mixes $value with child ${key}`).toBe(false);
      expect(key, `${file}: invalid token name ${key}`).not.toMatch(/[{}.]/);
      expect(typeof child === "object" && child !== null && !Array.isArray(child)).toBe(true);
      checkNode(child as Record<string, unknown>, [...path, key], ownType, file);
    }
    if (!hasValue) return;
    const at = `${file}: ${path.join(".")}`;
    expect(ownType, `${at} needs a $type`).not.toBe("");
    const v = node.$value;
    if (typeof v === "string" && /^\{[^{}]+\}$/.test(v)) return;
    if (ownType === "color") {
      const c = v as { colorSpace?: unknown; components?: unknown; hex?: unknown };
      expect(c.colorSpace, at).toBe("srgb");
      expect(Array.isArray(c.components) && c.components.length === 3, at).toBe(true);
      if (c.hex !== undefined) expect(c.hex, at).toMatch(/^#[0-9A-Fa-f]{6}$/);
    } else if (ownType === "dimension") {
      const d = v as { value?: unknown; unit?: unknown };
      expect(typeof d.value, at).toBe("number");
      expect(["px", "rem"], at).toContain(d.unit);
    } else if (ownType === "duration") {
      const d = v as { value?: unknown; unit?: unknown };
      expect(typeof d.value, at).toBe("number");
      expect(["ms", "s"], at).toContain(d.unit);
    } else if (ownType === "fontFamily") {
      expect(Array.isArray(v) && v.length > 0 && v.every((f) => typeof f === "string"), at).toBe(
        true,
      );
    } else if (ownType === "fontWeight") {
      expect(typeof v === "number" && v >= 1 && v <= 1000, at).toBe(true);
    } else if (ownType === "number") {
      expect(typeof v, at).toBe("number");
    }
  }

  test("every .tokens.json file follows DTCG 2025.10 format rules", () => {
    const files = globSync("*.tokens.json", { cwd: TOKENS }).toSorted();
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const json = JSON.parse(readFileSync(join(TOKENS, file), "utf8")) as Record<string, unknown>;
      checkNode(json, [], "", file);
    }
  });

  test("the resolver document follows DTCG 2025.10 resolver rules", () => {
    const resolver = JSON.parse(readFileSync(join(TOKENS, "fireproof.resolver.json"), "utf8")) as {
      $schema?: string;
      version?: string;
      sets: Record<string, { sources: { $ref: string }[] }>;
      modifiers: Record<string, { contexts: Record<string, { $ref: string }[]>; default: string }>;
      resolutionOrder: { $ref: string }[];
    };
    expect(resolver.$schema).toBe("https://www.designtokens.org/schemas/2025.10/resolver.json");
    expect(resolver.version).toBe("2025.10");
    for (const set of Object.values(resolver.sets))
      for (const source of set.sources) expect(existsSync(join(TOKENS, source.$ref))).toBe(true);
    for (const modifier of Object.values(resolver.modifiers)) {
      expect(Object.keys(modifier.contexts)).toContain(modifier.default);
      for (const list of Object.values(modifier.contexts))
        for (const source of list) expect(existsSync(join(TOKENS, source.$ref))).toBe(true);
    }
    for (const { $ref } of resolver.resolutionOrder) {
      const match = /^#\/(sets|modifiers)\/([\w-]+)$/.exec($ref);
      expect(match, `invalid resolutionOrder ref ${$ref}`).not.toBeNull();
      const [, kind, key] = match as unknown as [string, "sets" | "modifiers", string];
      expect(resolver[kind][key], `missing ${$ref}`).toBeDefined();
    }
  });
});
