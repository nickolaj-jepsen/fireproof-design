/**
 * Draws a component's examples in both themes and checks them: pictures to look at, contrast and other
 * accessibility problems (axe), text that runs out of the page, and anything that moves on hover. It reads
 * src/, so nothing has to be built first.
 *
 *   node scripts/shot.ts button state --out /tmp/shots --width 1280,390 --density compact --surface panels
 *
 * CHROMIUM names the browser; without it, `chromium` on the PATH.
 */
import { globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright-core";
import { build, createServer } from "vite";
import type { Contract, Example } from "../src/contract.ts";
import { CHROMIUM } from "./chromium.ts";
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
    /** How many pages to look at together. */
    jobs: { type: "string", default: "3" },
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
const PLACES = `[data-place="narrow"]{max-width:calc(22rem + var(--around, 0px))}
[data-place="rail"]{max-width:calc(var(--fp-rail) + var(--around, 0px))}
[data-place]:has(> [data-box]){--around:32px}
[data-place="open"] dialog{position:static;display:flex;flex-direction:column;margin:0}`;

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
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${contract.title}</title>
<meta name="viewport" content="width=device-width"><style>${styles}</style>
<style>body{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,560px),1fr))}${PLACES}</style></head>
<body>${specimen("dark")}${specimen("light")}<script>${script}</script></body></html>`;
};

const browser = await chromium.launch({ executablePath: CHROMIUM });
const axe = readFileSync(join(ROOT, "node_modules/axe-core/axe.min.js"), "utf8");
const out = resolve(values.out);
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

/** One component at one width: a picture, then the checks. */
async function look(name: string, width: number, file: string): Promise<void> {
  const tab = await browser.newPage({ viewport: { width, height: 900 } });
  tab.on("pageerror", (e) => report(name, width, e.message));
  await tab.goto(`file://${file}`);
  await tab.evaluate(() => document.fonts.ready);
  if (!values.check) {
    const suffix = [width, values.density, values.surface, values.focus].filter(Boolean).join("-");
    const target = join(out, `${name}-${suffix}.png`);
    await tab.locator("body").screenshot({ path: target });
    console.log(target);
  }
  const wide = await tab.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (wide > 0) report(name, width, `the page scrolls ${wide}px sideways`);

  await tab.evaluate(axe);
  const { violations } = await tab.evaluate(
    (off) =>
      // @ts-expect-error axe comes from the script above
      window.axe.run(document, {
        rules: Object.fromEntries(off.map((id) => [id, { enabled: false }])),
      }),
    WHOLE_PAGE,
  );
  for (const v of violations)
    for (const n of v.nodes.slice(0, 4))
      report(name, width, `${v.id}: ${n.html.slice(0, 160)} (${n.any[0]?.message ?? v.help})`);

  // Nothing moves under the pointer. The page does this itself for each element, so it is one round trip.
  const rects = (): Promise<string[]> =>
    tab.evaluate(() =>
      [...document.querySelectorAll("[class*=fp-]")].map((e) => {
        if (e.getClientRects().length === 0) return "";
        const r = e.getBoundingClientRect();
        return [r.x, r.y, r.width, r.height].map(Math.round).join();
      }),
    );
  for (const el of (await tab.$$("a[href], button, label, summary, li")).slice(0, 60)) {
    if (!(await el.isVisible())) continue;
    // Whatever has to scroll does so before the first look.
    await el.scrollIntoViewIfNeeded().catch(() => {});
    const still = await rects();
    await el.hover({ force: true, timeout: 2000 }).catch(() => {});
    const now = await rects();
    if (still.some((r, i) => r !== now[i])) {
      const what = (await el.evaluate((e) => e.outerHTML)).slice(0, 120);
      report(name, width, `something moves when the pointer is on ${what}`);
      break;
    }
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
