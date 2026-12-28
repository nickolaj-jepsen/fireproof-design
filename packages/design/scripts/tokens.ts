/**
 * Reads tokens/ and writes what is made from it: tokens.css and palette.css for the browser, theme.json
 * for Nix and other apps, tokens.json for the docs. `node scripts/tokens.ts` writes the 2 generated files that are
 * committed: theme.json, so ~/nixos can read it without a build, and src/roles.ts, which the source imports.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { contrast } from "../src/contrast.ts";

const ROOT = join(import.meta.dirname, "..");
const DIR = join(ROOT, "tokens");

export const LAYERS = "@layer fp.reset, fp.tokens, fp.base, fp.components, fp.utilities;";

type Json = { [key: string]: unknown };
interface Contrast {
  min: number;
  on: string[];
}
export interface Token {
  /** Dotted path in the token files, such as `role.text-soft`. */
  path: string;
  type: string;
  value: unknown;
  description?: string;
  contrast?: Contrast;
}
type Tokens = Map<string, Token>;

const isObject = (v: unknown): v is Json =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const read = (file: string): Json => JSON.parse(readFileSync(join(DIR, file), "utf8")) as Json;

/** Flattens a DTCG file into tokens. A `$type` on a group holds for everything under it. */
function flatten(node: Json, path: string[] = [], type = "", out: Tokens = new Map()): Tokens {
  const own = typeof node.$type === "string" ? node.$type : type;
  if ("$value" in node) {
    const ext = isObject(node.$extensions) ? node.$extensions["fireproofed.contrast"] : undefined;
    out.set(path.join("."), {
      path: path.join("."),
      type: own,
      value: node.$value,
      ...(typeof node.$description === "string" && { description: node.$description }),
      ...(ext !== undefined && { contrast: ext as Contrast }),
    });
    return out;
  }
  for (const [key, child] of Object.entries(node)) {
    if (!key.startsWith("$") && isObject(child)) flatten(child, [...path, key], own, out);
  }
  return out;
}

/** The tokens after a set of files, later files winning, with every `{alias}` followed to its value. */
function resolve(files: string[]): Tokens {
  const all: Tokens = new Map();
  for (const file of files) {
    for (const [path, token] of flatten(read(file))) {
      const before = all.get(path);
      all.set(path, { ...before, ...token, type: token.type || (before?.type ?? "") });
    }
  }
  const follow = (token: Token, seen: string[] = []): Token => {
    const alias = typeof token.value === "string" && /^\{(.+)\}$/.exec(token.value)?.[1];
    if (!alias) return token;
    const target = all.get(alias);
    if (!target) throw new Error(`${token.path} points at ${alias}, which does not exist`);
    if (seen.includes(alias)) throw new Error(`${token.path} points at itself`);
    return { ...token, value: follow(target, [...seen, alias]).value };
  };
  return new Map([...all].map(([path, token]) => [path, follow(token)]));
}

interface Resolver {
  sets: { base: { sources: { $ref: string }[] } };
  modifiers: Record<string, { contexts: Record<string, { $ref: string }[]>; default: string }>;
}
const resolver = read("fireproof.resolver.json") as unknown as Resolver;
const base = resolver.sets.base.sources.map((s) => s.$ref);
const context = (modifier: string, name: string): string[] => {
  const files = resolver.modifiers[modifier]?.contexts[name];
  if (!files) throw new Error(`The resolver has no ${modifier}: ${name}`);
  return files.map((f) => f.$ref);
};

/** `#RRGGBB` of a color token. The hex and the components are both in the file, so they must agree. */
export function hex(token: Token): string {
  const v = token.value as { hex: string; components: number[] };
  const from = `#${v.components
    .map((c) =>
      Math.round(c * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
  if (from.toUpperCase() !== v.hex)
    throw new Error(`${token.path}: hex ${v.hex} but components say ${from}`);
  return v.hex;
}

/** APCA (0.0.98G-4g) perceptual contrast `Lc` of `text` on `bg`. Positive is dark on light. */
export function apca(text: string, bg: string): number {
  const yOf = (color: string): number => {
    const [r, g, b] = [1, 3, 5].map(
      (i) => (Number.parseInt(color.slice(i, i + 2), 16) / 255) ** 2.4,
    ) as [number, number, number];
    const y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
    return y > 0.022 ? y : y + (0.022 - y) ** 1.414;
  };
  const yt = yOf(text);
  const yb = yOf(bg);
  if (Math.abs(yb - yt) < 0.0005) return 0;
  if (yb > yt) {
    const sapc = (yb ** 0.56 - yt ** 0.57) * 1.14;
    return sapc < 0.1 ? 0 : (sapc - 0.027) * 100;
  }
  const sapc = (yb ** 0.65 - yt ** 0.62) * 1.14;
  return sapc > -0.1 ? 0 : (sapc + 0.027) * 100;
}

export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];

const themes = Object.fromEntries(
  THEMES.map((t) => [t, resolve([...base, ...context("theme", t)])]),
) as Record<Theme, Tokens>;
const scale = resolve(base);
/** What a modifier changes against the base, resolved with the base so that aliases work. */
function changes(modifier: string, name: string): Token[] {
  const files = context(modifier, name);
  const full = resolve([...base, ...files]);
  return files.flatMap((f) => [...flatten(read(f)).keys()]).map((path) => full.get(path) as Token);
}

export interface Role {
  name: string;
  description: string;
  value: Record<Theme, string>;
  /** Each surface the role has to be readable on, with WCAG ratio and APCA Lc in both themes. */
  contrast: {
    on: string;
    min: number;
    ratio: Record<Theme, number>;
    apca: Record<Theme, number>;
  }[];
}

/** Every color role, checked: both themes define it with matching metadata, and it is readable where it says it is. */
export function roles(): Role[] {
  const names = THEMES.map((t) => [...themes[t].keys()].filter((p) => p.startsWith("role.")));
  const [light = [], dark = []] = names;
  const odd = [
    ...light.filter((n) => !dark.includes(n)),
    ...dark.filter((n) => !light.includes(n)),
  ];
  if (odd.length) throw new Error(`Only one theme defines ${odd.join(", ")}`);
  const get = (t: Theme, path: string): Token => {
    const token = themes[t].get(path);
    if (!token) throw new Error(`No ${path} in the ${t} theme`);
    return token;
  };
  return light.map((path) => {
    const token = get("light", path);
    const other = get("dark", path);
    if ((token.description ?? "") !== (other.description ?? ""))
      throw new Error(`${path} has different descriptions in light and dark`);
    if (JSON.stringify(token.contrast ?? null) !== JSON.stringify(other.contrast ?? null))
      throw new Error(`${path} has different contrast rules in light and dark`);
    const value = { light: hex(token), dark: hex(other) };
    const pairs = (token.contrast?.on ?? []).map((on) => {
      const ratio = Object.fromEntries(
        THEMES.map((t) => [t, contrast(value[t], hex(get(t, `role.${on}`)))]),
      ) as Record<Theme, number>;
      const lc = Object.fromEntries(
        THEMES.map((t) => [t, Math.round(apca(value[t], hex(get(t, `role.${on}`))) * 10) / 10]),
      ) as Record<Theme, number>;
      return { on, min: token.contrast?.min ?? 0, ratio, apca: lc };
    });
    return {
      name: path.slice("role.".length),
      description: token.description ?? "",
      value,
      contrast: pairs,
    };
  });
}

/** Curated Flexoki accent presets that sites can choose with `data-accent`. */
export interface AccentPreset {
  name: string;
  accent: string;
  hover: string;
  active: string;
  ink: Record<Theme, string>;
}

const paletteColor = (path: string): string => {
  const token = scale.get(`color.${path}`);
  if (!token) throw new Error(`No color ${path}`);
  return hex(token);
};

export const ACCENTS: readonly AccentPreset[] = [
  {
    name: "teal",
    accent: paletteColor("cyan.500"),
    hover: paletteColor("cyan.400"),
    active: paletteColor("cyan.active"),
    ink: { light: paletteColor("cyan.on-light"), dark: paletteColor("cyan.400") },
  },
  {
    name: "slate",
    accent: paletteColor("blue.400"),
    hover: paletteColor("blue.300"),
    active: paletteColor("blue.active"),
    ink: { light: paletteColor("blue.600"), dark: paletteColor("blue.on-dark") },
  },
  {
    name: "plum",
    accent: paletteColor("purple.400"),
    hover: paletteColor("purple.300"),
    active: paletteColor("purple.active"),
    ink: { light: paletteColor("purple.600"), dark: paletteColor("purple.on-dark") },
  },
  {
    name: "moss",
    accent: paletteColor("green.500"),
    hover: paletteColor("green.400"),
    active: paletteColor("green.active"),
    ink: { light: paletteColor("green.on-light"), dark: paletteColor("green.400") },
  },
];

/** The pairs that miss their minimum, in words. Empty when the palette is sound. */
export function failures(list: Role[] = roles()): string[] {
  const roleErrors = list.flatMap((role) =>
    role.contrast.flatMap(({ on, min, ratio }) =>
      THEMES.filter((t) => ratio[t] < min).map(
        (t) => `${role.name} on ${on} is ${ratio[t].toFixed(2)}:1 in ${t}, and needs ${min}:1`,
      ),
    ),
  );
  if (list.length < 5) return roleErrors;
  const byName = new Map(list.map((r) => [r.name, r]));
  const bg = byName.get("bg");
  const raised = byName.get("bg-raised");
  const onAccent = byName.get("text-on-accent");
  if (!bg || !raised || !onAccent) return roleErrors;
  const accentErrors = ACCENTS.flatMap((preset) => {
    const out: string[] = [];
    for (const [label, fill] of [
      ["accent", preset.accent],
      ["accent-hover", preset.hover],
      ["accent-active", preset.active],
    ] as const) {
      for (const t of THEMES) {
        const r = contrast(onAccent.value[t], fill);
        if (r < 4.5)
          out.push(
            `accent=${preset.name} text-on-accent on ${label} is ${r.toFixed(2)}:1 in ${t}, and needs 4.5:1`,
          );
      }
    }
    for (const t of THEMES) {
      for (const [surface, col] of [
        ["bg", bg.value[t]],
        ["bg-raised", raised.value[t]],
      ] as const) {
        const r = contrast(preset.accent, col);
        if (r < 3)
          out.push(
            `accent=${preset.name} accent on ${surface} is ${r.toFixed(2)}:1 in ${t}, and needs 3:1`,
          );
      }
      const inkR = contrast(preset.ink[t], bg.value[t]);
      if (inkR < 4.5)
        out.push(
          `accent=${preset.name} accent-ink on bg is ${inkR.toFixed(2)}:1 in ${t}, and needs 4.5:1`,
        );
    }
    return out;
  });
  return [...roleErrors, ...accentErrors];
}

/** The custom property that carries a token of the scale. */
function property(path: string): string {
  const [group = "", ...rest] = path.split(".");
  const name = rest.join("-");
  switch (group) {
    case "type": {
      const [step, part] = rest;
      return `--fp-${part === "size" ? "size" : "line"}-${step}`;
    }
    case "size":
    case "font":
    case "motion":
    case "line":
      return `--fp-${name}`;
    default:
      return `--fp-${group}-${name}`;
  }
}

const GENERIC = new Set(["serif", "sans-serif", "monospace", "ui-monospace", "system-ui"]);
function css(token: Token): string {
  const v = token.value;
  if (token.type === "color") return hex(token);
  if (token.type === "fontFamily")
    return (v as string[])
      .map((f) => (GENERIC.has(f) ? f : f.includes(" ") ? `"${f}"` : f))
      .join(", ");
  if (isObject(v) && "unit" in v)
    return v.value === 0 ? `0${v.unit as string}` : `${v.value as number}${v.unit as string}`;
  return String(v);
}

const block = (selector: string, lines: string[], indent = "  "): string =>
  `${indent}${selector} {\n${lines.map((l) => `${indent}  ${l}`).join("\n")}\n${indent}}`;
const declare = (tokens: Token[]): string[] => tokens.map((t) => `${property(t.path)}: ${css(t)};`);

/** Under `prefers-contrast: more`, each softer text and rule role steps up toward the stronger one. */
const MORE = [
  ["text", "text-strong"],
  ["text-soft", "text"],
  ["text-quiet", "text-soft"],
  ["rule", "rule-control"],
  ["rule-strong", "text-soft"],
  ["rule-control", "text"],
] as const;

/** `src/roles.ts`: what `themeFrom` makes other themes from. */
export function rolesTs(): string {
  const all = roles();
  const values = (t: Theme): string =>
    all.map((r) => `    ${JSON.stringify(r.name)}: "${r.value[t]}",\n`).join("");
  const readable = all.flatMap(({ name, contrast: pairs }) =>
    pairs.length ? [[name, pairs[0]?.min, pairs.map((p) => p.on)]] : [],
  );
  const list = (rows: readonly unknown[]): string =>
    rows.map((row) => `  ${JSON.stringify(row)},\n`).join("");
  return `// Generated from tokens/ by scripts/tokens.ts.
export const ROLES = {
  light: {
${values("light")}  },
  dark: {
${values("dark")}  },
};
export type Role = keyof typeof ROLES.light;
/** A role, the contrast it needs, and what it needs it on. */
export const READABLE: readonly (readonly [Role, number, readonly Role[]])[] = [
${list(readable)}];
/** What a role becomes for a reader who asks for more contrast. */
export const MORE: readonly (readonly [Role, Role])[] = [
${list(MORE)}];
`;
}

/** `tokens.css`: every role in both themes, the scale, and the switches that change them. */
export function tokensCss(): string {
  const allRoles = roles();
  const byName = new Map(allRoles.map((r) => [r.name, r]));
  const colorDecl = (name: string, { light, dark }: Record<Theme, string>): string =>
    light === dark ? `--fp-${name}: ${light};` : `--fp-${name}: light-dark(${light}, ${dark});`;
  const colors = allRoles.map(({ name, value }) => colorDecl(name, value));
  const moreContrast = MORE.map(([target, from]) => {
    const found = byName.get(from);
    if (!found) throw new Error(`No role ${from} for prefers-contrast: more`);
    return colorDecl(target, found.value);
  });
  const steps = [...scale.values()].filter((t) => !t.path.startsWith("color."));
  // A regular part in a compact one takes back what compact changed, and nothing else. What a site sets itself, such
  // as its fonts, then holds there too.
  const compact = new Set(changes("density", "compact").map((t) => t.path));
  const back = (tokens: Token[]): Token[] => tokens.filter((t) => compact.has(t.path));
  const phone = changes("viewport", "phone");
  const accentBlocks = ACCENTS.map((p) =>
    block(`[data-accent="${p.name}"],\n  [data-accent="${p.name}"] [data-theme]`, [
      `--fp-accent: ${p.accent};`,
      `--fp-accent-hover: ${p.hover};`,
      `--fp-accent-active: ${p.active};`,
      colorDecl("accent-ink", p.ink),
    ]),
  ).join("\n");

  return `${LAYERS}

/* Generated from tokens/ by scripts/tokens.ts. */
@layer fp.tokens {
  :root {
    color-scheme: light dark;
    /* The space beside a page. It follows the window, which a token file cannot say. */
    --fp-gutter: clamp(1rem, 4vw, 3rem);
  }
  [data-theme="light"] {
    color-scheme: only light;
  }
  [data-theme="dark"] {
    color-scheme: only dark;
  }

  /* On [data-theme] too: Vite and Next rewrite light-dark() for older browsers, and what they write only
     follows a nested theme where the roles are declared again. */
${block(":root,\n  [data-theme]", colors)}

${block(":root", declare(steps))}
${block('[data-density="regular"]', declare(back(steps)))}

  @media (max-width: 40rem) {
${block(":root", declare(phone), "    ")}
${block('[data-density="regular"]', declare(back(phone)), "    ")}
  }

${block('[data-density="compact"]', declare(changes("density", "compact")))}

  @media (pointer: coarse) {
${block(":root,\n    [data-density]", declare(changes("pointer", "coarse")), "    ")}
  }

${block('[data-surface="panels"]', declare(changes("surface", "panels")))}
${block('[data-surface="plain"]', declare(steps.filter((t) => t.path.startsWith("radius."))))}

  @media (prefers-reduced-motion: reduce) {
    :root {
      --fp-fade: 0s;
    }
  }

  @media (prefers-contrast: more) {
${block(":root,\n    [data-theme]", moreContrast, "    ")}
  }

${accentBlocks}

  [data-focus="accent"],
  [data-focus="accent"] [data-theme] {
    --fp-focus: var(--fp-accent-ink);
  }
}
`;
}

/** `palette.css`: the raw colors, for pictures. Components never use it. */
export function paletteCss(): string {
  const raw = [...scale.values()].filter((t) => t.path.startsWith("color."));
  return `${LAYERS}

/* Generated from tokens/ by scripts/tokens.ts. The raw colors, for pictures. For anything else
   use a role from tokens.css: a role follows the theme and has been checked for contrast. */
@layer fp.tokens {
${block(
  ":root",
  raw.map((t) => `--fp-${t.path.slice("color.".length).replaceAll(".", "-")}: ${hex(t)};`),
)}
}
`;
}

const bare = (path: string): string => {
  const token = scale.get(`color.${path}`);
  if (!token) throw new Error(`No color ${path}`);
  return hex(token).slice(1);
};
const HUES = ["red", "orange", "yellow", "green", "cyan", "blue", "purple", "magenta"];
const camel = (name: string): string => name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

/**
 * `theme.json`: colors without `#`, ready for Nix. `dark.colors` and `dark.ansi` are the names and values
 * `fireproof.theme` has in ~/nixos. The light theme is its counterpart.
 */
export function themeJson(): string {
  const all = roles();
  const role = (theme: Theme, name: string): string => {
    const found = all.find((r) => r.name === name);
    if (!found) throw new Error(`No role ${name}`);
    return found.value[theme].slice(1);
  };
  const hues = Object.fromEntries(
    HUES.flatMap((h) => [
      [h, bare(`${h}.400`)],
      [`${h}Alt`, bare(`${h}.600`)],
    ]),
  );
  const literal = { black: bare("black"), white: bare("gray.150"), whiteAlt: bare("gray.50") };
  const ansiHues = ["red", "green", "yellow", "blue", "magenta", "cyan"];
  const ansi = (
    normal: number,
    bright: number,
    ends: [string, string, string, string],
  ): string[] => {
    const [black, white, brightBlack, brightWhite] = ends.map(bare) as [
      string,
      string,
      string,
      string,
    ];
    const row = (step: number): string[] => ansiHues.map((h) => bare(`${h}.${step}`));
    return [black, ...row(normal), white, brightBlack, ...row(bright), brightWhite];
  };
  const theme = (t: Theme, colors: Record<string, string>, terminal: string[]) => {
    const own = all.filter((r) => !r.name.startsWith("code-"));
    const code = all.filter((r) => r.name.startsWith("code-"));
    return {
      colors,
      roles: Object.fromEntries(own.map((r) => [camel(r.name), role(t, r.name)])),
      syntax: Object.fromEntries(
        code.map((r) => [camel(r.name.slice("code-".length)), role(t, r.name)]),
      ),
      ansi: terminal,
    };
  };
  const font = (name: string): string =>
    ((scale.get(`font.${name}`)?.value ?? []) as string[])[0] ?? "";
  const out = {
    dark: theme(
      "dark",
      {
        bg: bare("gray.950"),
        bgAlt: bare("gray.900"),
        fg: bare("gray.150"),
        fgAlt: bare("gray.300"),
        muted: bare("gray.500"),
        ui: bare("gray.850"),
        uiAlt: bare("gray.800"),
        ...literal,
        accent: bare("accent.400"),
        accentContainer: bare("accent.800"),
        ...hues,
      },
      ansi(600, 400, ["black", "gray.150", "gray.500", "gray.50"]),
    ),
    light: theme(
      "light",
      {
        bg: bare("paper"),
        bgAlt: bare("gray.50"),
        fg: bare("gray.900"),
        fgAlt: bare("gray.700"),
        muted: bare("gray.600"),
        ui: bare("gray.100"),
        uiAlt: bare("gray.200"),
        ...literal,
        accent: bare("accent.600"),
        accentContainer: bare("accent.100"),
        ...hues,
      },
      ansi(600, 700, ["black", "gray.600", "gray.500", "gray.800"]),
    ),
    font: { serif: font("serif"), mono: font("mono") },
  };
  return `${JSON.stringify(out, null, 2)}\n`;
}

/** `tokens.json`: every token with its property, for the docs. */
export function tokensJson(): string {
  const modes = {
    phone: changes("viewport", "phone"),
    compact: changes("density", "compact"),
    coarse: changes("pointer", "coarse"),
    panels: changes("surface", "panels"),
  };
  const steps = [...scale.values()]
    .filter((t) => !t.path.startsWith("color."))
    .map((t) => ({
      path: t.path,
      property: property(t.path),
      value: css(t),
      description: t.description ?? "",
      modes: Object.fromEntries(
        Object.entries(modes).flatMap(([mode, list]) => {
          const found = list.find((c) => c.path === t.path);
          return found ? [[mode, css(found)]] : [];
        }),
      ),
    }));
  const palette = [...scale.values()]
    .filter((t) => t.path.startsWith("color."))
    .map((t) => ({
      name: t.path.slice("color.".length),
      value: hex(t),
      description: t.description ?? "",
    }));
  return `${JSON.stringify({ roles: roles(), accents: ACCENTS, scale: steps, palette }, null, 2)}\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const failed = failures();
  if (failed.length) throw new Error(failed.join("\n"));
  writeFileSync(join(ROOT, "theme.json"), themeJson());
  writeFileSync(join(ROOT, "src/roles.ts"), rolesTs());
}
