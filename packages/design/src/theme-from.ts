/**
 * A theme from 3 colors, for a site that lets the reader bring their own. The other roles stand between the ground and
 * the text where they stand in Fireproof's own theme, and what has to be readable is moved until it is.
 */
import { contrast, luminance } from "./contrast.ts";
import { hexOf } from "./hex.ts";
import { MORE, READABLE, ROLES, type Role } from "./roles.ts";

export interface Seeds {
  /** The ground of the page. */
  bg: string;
  /** Running text. */
  text: string;
  /** What is chosen, and the one main action. */
  accent: string;
}
export interface ThemeFrom {
  /** For `data-theme`: light when the ground is brighter than the text. */
  theme: "light" | "dark";
  /** Every color role as a custom property, such as `--fp-bg-raised`. */
  vars: Record<`--fp-${Role}`, string>;
}

type Rgb = [number, number, number];
const rgb = (color: string): Rgb =>
  [1, 3, 5].map((at) => Number.parseInt(color.slice(at, at + 2), 16)) as Rgb;

function hex(color: string): string {
  const code = hexOf(color);
  if (!code) throw new Error(`${color} is not a hex color`);
  return code;
}

/** The color at `t` on the way from `a` to `b`. Past 1 it goes on in the same direction. */
function mix(a: string, b: string, t: number): string {
  const to = rgb(b);
  const at = rgb(a).map((from, i) => from + ((to[i] as number) - from) * t);
  const digits = at.map((c) =>
    Math.round(Math.min(255, Math.max(0, c)))
      .toString(16)
      .padStart(2, "0"),
  );
  return `#${digits.join("")}`.toUpperCase();
}

const mean = (color: string): number => rgb(color).reduce((sum, c) => sum + c) / 3;

/** The least of the way from `from` to `to` that is good enough. All of it always is. */
function least(from: string, to: string, good: (color: string) => boolean): string {
  if (good(from)) return from;
  let [no, yes] = [0, 1];
  for (let i = 0; i < 12; i++) {
    const t = (no + yes) / 2;
    if (good(mix(from, to, t))) yes = t;
    else no = t;
  }
  return mix(from, to, yes);
}

const roles = Object.keys(ROLES.light) as Role[];
/** A surface or a hairline is a step off the ground, and that step is as large on every ground. */
const isStep = (role: Role): boolean =>
  role.startsWith("bg") || role === "rule" || role === "rule-strong";

/** These are between the ground and the text too. The rest of the code and of a chart has colors of its own. */
const BETWEEN = new Set<Role>([
  "rule-control",
  "focus",
  "chart-1",
  "code-text",
  "code-comment",
  "code-punctuation",
]);

/**
 * Every color role for a ground, a text color and an accent, each `#RGB` or `#RRGGBB`. Fireproof's own 3 colors give its
 * own theme. The states, the colors in code and those of a chart keep their hue. Every pair has the contrast it has in Fireproof, whatever
 * the 3 colors are, so a color that can't be read on the ground isn't the one that was asked for.
 *
 * `contrast: "more"` is for a reader who asks for it with `prefers-contrast`.
 */
export function themeFrom(
  seeds: Seeds,
  { contrast: wanted }: { contrast?: "more" | undefined } = {},
): ThemeFrom {
  const [bg, text, accent] = [hex(seeds.bg), hex(seeds.text), hex(seeds.accent)];
  const theme = luminance(bg) > luminance(text) ? "light" : "dark";
  const own = ROLES[theme];
  const out: Record<Role, string> = { ...own };

  if (bg !== own.bg || text !== own.text || accent !== own["accent-ink"]) {
    const [black, white] = ["#000000", "#FFFFFF"] as const;
    /** What is not readable moves this way: it is the end that the ground is further from. */
    const end = contrast(black, bg) >= contrast(white, bg) ? black : white;
    const range = mean(own.text) - mean(own.bg);
    const larger = Math.abs(range / (mean(text) - mean(bg) || 1));

    for (const role of roles) {
      const t = (mean(own[role]) - mean(own.bg)) / range;
      if (role === "bg") out.bg = bg;
      else if (isStep(role)) {
        const step = mix(bg, text, Math.min(0.5, t * larger));
        // On a ground in the middle, a step toward the text could leave no color that is readable on it.
        out[role] = role.startsWith("rule")
          ? step
          : least(step, bg, (color) => contrast(end, color) >= 4.5);
      } else if (role.startsWith("text") || BETWEEN.has(role)) out[role] = mix(bg, text, t);
    }
    out["accent-ink"] = accent;
    out.accent = accent;

    for (const [role, min, on] of READABLE)
      if (!role.endsWith("-on-fill") && role !== "text-on-accent")
        out[role] = least(out[role], end, (color) =>
          on.every((surface) => contrast(color, out[surface]) >= min),
        );

    // Dark words on the accent as in Fireproof, unless it is too dark for them.
    const dark = own["text-on-accent"];
    const onAccent = contrast(dark, out.accent) >= 4.5 ? dark : best(out.accent);
    const away = luminance(onAccent) > luminance(out.accent) ? black : white;
    out["text-on-accent"] = onAccent;
    out["accent-hover"] = mix(out.accent, away, 0.2);
    out["accent-active"] = least(
      mix(out.accent, onAccent, 0.06),
      away,
      (color) => contrast(onAccent, color) >= 4.5,
    );
  }

  const roleOf = wanted === "more" ? { ...out } : undefined;
  if (roleOf) for (const [role, from] of MORE) out[role] = roleOf[from];
  return {
    theme,
    vars: Object.fromEntries(roles.map((role) => [`--fp-${role}`, out[role]])) as ThemeFrom["vars"],
  };
}

const best = (ground: string): string =>
  contrast("#000000", ground) >= contrast("#FFFFFF", ground) ? "#000000" : "#FFFFFF";
