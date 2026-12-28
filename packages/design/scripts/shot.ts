/**
 * Draws a component's examples in both themes and checks them: pictures to look at, contrast and other
 * accessibility problems (axe), text that runs out of the page, and anything that moves on hover. It reads
 * src/, so nothing has to be built first.
 *
 *   node scripts/shot.ts button state --out /tmp/shots --width 1280,390 --density compact --surface panels
 *   node scripts/shot.ts --check --rtl --forced-colors --contrast --zoom 200 --width 320
 *   node scripts/shot.ts --out /tmp/shots --compare /tmp/baseline
 *
 * BROWSER selects chromium (default), firefox, or webkit. CHROMIUM names the Chromium binary.
 */
import { existsSync, globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { build, createServer } from "vite";
import type { Contract, Example } from "../src/contract.ts";
import { launchBrowser } from "./chromium.ts";
import { className, sheet } from "./css.ts";
import { tokensCss } from "./tokens.ts";

const ROOT = join(import.meta.dirname, "..");
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: "string", default: ".cache/shots" },
    width: { type: "string", default: "1280,390" },
    density: { type: "string" },
    surface: { type: "string" },
    focus: { type: "string" },
    /** Render pages right-to-left (`dir="rtl"`). */
    rtl: { type: "boolean", default: false },
    /** Emulate Windows high contrast (`forced-colors: active`). */
    "forced-colors": { type: "boolean", default: false },
    /** Emulate `prefers-reduced-motion: reduce`. */
    "reduced-motion": { type: "boolean", default: false },
    /** Emulate `prefers-contrast: more`. */
    contrast: { type: "boolean", default: false },
    /** Root text zoom percentage, such as `200` for WCAG 200% text resize. */
    zoom: { type: "string" },
    /** Compare rendered screenshots against a baseline directory. */
    compare: { type: "string" },
    /** How many pages to look at together. */
    jobs: { type: "string", default: String(availableParallelism()) },
    /** Leave the pictures out and only check. */
    check: { type: "boolean", default: false },
  },
});
const names = positionals.length
  ? positionals
  : globSync("src/components/*/*.contract.ts", { cwd: ROOT }).map((f) =>
      basename(f, ".contract.ts"),
    );

const vite = await createServer({
  root: ROOT,
  configFile: false,
  logLevel: "error",
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
  css: { modules: { generateScopedName: (local, file) => className(local, file) } },
});
const load = async <T>(file: string): Promise<T> =>
  ((await vite.ssrLoadModule(file)) as { default: T }).default;

const styles = [
  readFileSync(join(ROOT, "src/css/fonts.css"), "utf8")
    .replaceAll("../fonts/", `file://${ROOT}/fonts/`)
    .replaceAll("optional", "block"),
  tokensCss(),
  readFileSync(join(ROOT, "src/css/base.css"), "utf8"),
  ...(await sheet()).map((s) => s.css),
].join("\n");

/** The shared scripts, as a page without a bundler would run them. */
const bundle = await build({
  root: ROOT,
  configFile: false,
  logLevel: "error",
  build: { write: false, lib: { entry: "src/scripts/auto.ts", formats: ["iife"], name: "fp" } },
});
const [first] = Array.isArray(bundle) ? bundle : [bundle];
const chunk = first && "output" in first ? first.output[0].code : "";
const script = chunk.replaceAll("</script", "<\\/script");

/** Where an example stands, as `.docs-stage` in the docs draws it. */
const PLACES = `body:has([data-place="window"]){grid-template-columns:minmax(0,1fr)}
[data-place="narrow"]{max-width:calc(22rem + var(--around, 0px))}
[data-place="rail"]{max-width:calc(var(--fp-rail) + var(--around, 0px))}
[data-place]:has(> [data-box]){--around:32px}
[data-place="open"] :is(dialog,[popover]){position:static;margin:0;clip-path:none;interactivity:auto}
[data-place="open"] :is(dialog,[popover])::after{content:none}
[data-place="open"] dialog{display:flex;flex-direction:column}
[data-place="open"] [popover]{display:grid;width:min(100%,var(--fp-popover-width,24rem))}`;

/** What stands on the backdrop itself. */
const OUTSIDE = new Set(["panels", "masthead", "footer"]);

const page = (contract: Contract, list: Example[]): string => {
  const attributes = ["density", "surface", "focus"]
    .flatMap((k) => (values[k as "density"] ? [`data-${k}="${values[k as "density"]}"`] : []))
    .join(" ");
  const specimen = (theme: string): string =>
    `<section data-theme="${theme}" ${attributes} style="padding:32px;min-width:0">${list
      .map((e) => {
        const frame = Object.entries(e.frame ?? {})
          .map(([k, v]) => ` ${k}="${v}"`)
          .join("");
        // Both themes are on one page, so ids and radio groups need to be told apart.
        const html = e.html
          .replace(
            /\b(id|for|name|href="#|commandfor|popovertarget|aria-describedby|aria-labelledby|aria-controls|data-fp-filter|list)="([^"]+)"/g,
            (all, key: string, value: string) =>
              `${key}="${value
                .split(" ")
                .map((v) => `${v}-${theme}`)
                .join(" ")}"`,
          )
          .replace(/href="#([^"]+)"/g, `href="#$1-${theme}"`);
        // On panels, what is not made of panels stands in one.
        const boxed =
          values.surface === "panels" &&
          !OUTSIDE.has(contract.name) &&
          !html.startsWith('<div class="fp-panels"');
        const inside = boxed
          ? `<div data-box style="padding:16px;border-radius:8px;background:var(--fp-bg)">${html}</div>`
          : html;
        return `<h2 style="font:400 12px/20px sans-serif;opacity:.7;margin:32px 0 12px">${e.name}</h2><div${frame}>${inside}</div>`;
      })
      .join("")}</section>`;
  const dir = values.rtl ? ' dir="rtl"' : "";
  const zoom = values.zoom ? `html{font-size:${Number(values.zoom)}%}` : "";
  return `<!doctype html><html lang="en"${dir}><head><meta charset="utf-8"><title>${contract.title}</title>
<meta name="viewport" content="width=device-width"><style>${styles}</style>
<style>${zoom}body{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,560px),1fr))}${PLACES}</style></head>
<body>${specimen("dark")}${specimen("light")}<script>${script}</script></body></html>`;
};

const browser = await launchBrowser();
const axe = readFileSync(join(ROOT, "node_modules/axe-core/axe.min.js"), "utf8");
const out = resolve(values.out);
const baseline = values.compare ? resolve(values.compare) : undefined;
mkdirSync(out, { recursive: true });
/** axe rules about a whole page. This one is made of fragments. */
const WHOLE_PAGE = [
  "region",
  "page-has-heading-one",
  "heading-order",
  "landmark-one-main",
  "landmark-unique",
  "landmark-no-duplicate-banner",
  "landmark-no-duplicate-contentinfo",
  "landmark-no-duplicate-main",
  "landmark-banner-is-top-level",
  "landmark-contentinfo-is-top-level",
  "landmark-main-is-top-level",
];
let problems = 0;
const report = (name: string, width: number, text: string): void => {
  problems += 1;
  console.log(`${name} at ${width}: ${text}`);
};

/** Compares two PNG buffers in the browser and returns the fraction of pixels that differ, or a size mismatch. */
async function diffPng(
  tab: Awaited<ReturnType<typeof browser.newPage>>,
  actual: Buffer,
  expected: Buffer,
): Promise<{ mismatch?: string; ratio: number }> {
  if (actual.equals(expected)) return { ratio: 0 };
  return tab.evaluate(
    async ([a, b]) => {
      const load = (src: string) =>
        new Promise<HTMLImageElement>((ok, fail) => {
          const img = new Image();
          img.onload = () => ok(img);
          img.onerror = fail;
          img.src = src;
        });
      const [ia, ib] = await Promise.all([load(a), load(b)]);
      if (ia.width !== ib.width || ia.height !== ib.height)
        return { mismatch: `${ia.width}x${ia.height} vs ${ib.width}x${ib.height}`, ratio: 1 };
      const draw = (img: HTMLImageElement) => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0);
        return ctx.getImageData(0, 0, img.width, img.height).data;
      };
      const [da, db] = [draw(ia), draw(ib)];
      let changed = 0;
      for (let i = 0; i < da.length; i += 4) {
        if (
          Math.abs((da[i] ?? 0) - (db[i] ?? 0)) > 2 ||
          Math.abs((da[i + 1] ?? 0) - (db[i + 1] ?? 0)) > 2 ||
          Math.abs((da[i + 2] ?? 0) - (db[i + 2] ?? 0)) > 2 ||
          Math.abs((da[i + 3] ?? 0) - (db[i + 3] ?? 0)) > 2
        )
          changed += 1;
      }
      return { ratio: changed / (ia.width * ia.height) };
    },
    [
      `data:image/png;base64,${actual.toString("base64")}`,
      `data:image/png;base64,${expected.toString("base64")}`,
    ] as const,
  );
}

/** One component at one width: a picture, then the checks. */
async function look(name: string, width: number, file: string): Promise<void> {
  const tab = await browser.newPage({
    viewport: { width, height: 900 },
    ...(values["forced-colors"] && { forcedColors: "active" }),
    ...(values["reduced-motion"] && { reducedMotion: "reduce" }),
    ...(values.contrast && { contrast: "more" }),
  });
  tab.on("pageerror", (e) => report(name, width, e.message));
  await tab.goto(`file://${file}`);
  await tab.evaluate(() => document.fonts.ready);
  if (!values.check || baseline) {
    const suffix = [
      width,
      values.density,
      values.surface,
      values.focus,
      values.rtl && "rtl",
      values["forced-colors"] && "forced",
      values.contrast && "contrast",
      values.zoom && `zoom${values.zoom}`,
    ]
      .filter(Boolean)
      .join("-");
    const fileName = `${name}-${suffix}.png`;
    const target = join(out, fileName);
    const png = await tab.locator("body").screenshot(values.check ? undefined : { path: target });
    if (!values.check) console.log(target);
    if (baseline) {
      const ref = join(baseline, fileName);
      if (!existsSync(ref)) report(name, width, `no baseline screenshot at ${ref}`);
      else {
        const diff = await diffPng(tab, png, readFileSync(ref));
        if (diff.mismatch) report(name, width, `screenshot size changed: ${diff.mismatch}`);
        else if (diff.ratio > 0.001)
          report(name, width, `screenshot differs by ${(diff.ratio * 100).toFixed(2)}% of pixels`);
      }
    }
  }
  const wide = await tab.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (wide > 0) report(name, width, `the page scrolls ${wide}px sideways`);

  await tab.evaluate(axe);
  // Under forced-colors, Chromium paints system colors while getComputedStyle still reports author text color.
  const off = values["forced-colors"] ? [...WHOLE_PAGE, "color-contrast"] : WHOLE_PAGE;
  const { violations } = await tab.evaluate(
    (disabled) =>
      // @ts-expect-error axe comes from the script above
      window.axe.run(document, {
        rules: Object.fromEntries(disabled.map((id) => [id, { enabled: false }])),
      }),
    off,
  );
  for (const v of violations)
    for (const n of v.nodes.slice(0, 4))
      report(name, width, `${v.id}: ${n.html.slice(0, 160)} (${n.any[0]?.message ?? v.help})`);

  // Nothing moves under the pointer. The page itself finds the next element and says what the last one did. Playwright's
  // hover() asks the page many times for each element and waits for frames, which took most of this script's time.
  await tab.evaluate(() => {
    const all = [...document.querySelectorAll("[class*=fp-]")];
    const rects = (): string[] => {
      // What moves slowly counts by where it ends.
      for (const a of document.getAnimations()) if (a instanceof CSSTransition) a.finish();
      return all.map((e) => {
        if (e.getClientRects().length === 0) return "";
        const r = e.getBoundingClientRect();
        return [r.x, r.y, r.width, r.height].map(Math.round).join();
      });
    };
    const list = [...document.querySelectorAll("a[href], button, label, summary, li")].slice(0, 60);
    let last: { element: Element; still: string[] } | undefined;
    const next = async (): Promise<{ moves: string } | { x: number; y: number } | undefined> => {
      if (last) {
        const { element, still } = last;
        const now = rects();
        if (still.some((r, i) => r !== now[i])) return { moves: element.outerHTML.slice(0, 120) };
      }
      const element = list.shift();
      if (!element) return undefined;
      last = undefined;
      const { x, y, width, height } = element.getBoundingClientRect();
      if (!element.checkVisibility({ visibilityProperty: true }) || !width || !height)
        return next();
      // Whatever has to scroll does so before the first look.
      element.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
      const box = element.getBoundingClientRect();
      if (box.x !== x || box.y !== y) {
        element.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      }
      // The middle of its first line, or of as much of it as the window shows.
      const line = [...element.getClientRects()].find((r) => r.width * r.height > 1) ?? box;
      const middle = (from: number, to: number, size: number): number =>
        (Math.max(0, Math.min(from, size)) + Math.max(0, Math.min(to, size))) / 2;
      last = { element, still: rects() };
      return {
        x: middle(line.left, line.right, innerWidth),
        y: middle(line.top, line.bottom, innerHeight),
      };
    };
    Object.assign(window, { nextToHover: next });
  });
  for (;;) {
    // @ts-expect-error it comes from the script above
    const at = await tab.evaluate(() => window.nextToHover());
    if (!at) break;
    if ("moves" in at) {
      report(name, width, `something moves when the pointer is on ${at.moves}`);
      break;
    }
    await tab.mouse.move(at.x, at.y);
  }
  await tab.close();
}

try {
  const jobs: (() => Promise<void>)[] = [];
  for (const name of names) {
    const contract = await load<Contract>(`/src/components/${name}/${name}.contract.ts`);
    const list = await load<Example[]>(`/src/components/${name}/${name}.examples.tsx`);
    const file = join(out, `${name}.html`);
    writeFileSync(file, page(contract, list));
    for (const width of values.width.split(",").map(Number))
      jobs.push(() => look(name, width, file));
  }
  const work = async (): Promise<void> => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job();
  };
  await Promise.all(Array.from({ length: Number(values.jobs) }, work));
} finally {
  await browser.close();
  await vite.close();
}
console.log(problems ? `${problems} problems` : "No problems found");
process.exitCode = problems ? 1 : 0;
