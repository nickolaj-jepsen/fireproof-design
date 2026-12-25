/**
 * Draws a component's examples in both themes and checks them: pictures to look at, contrast and other
 * accessibility problems (axe), text that runs out of the page, and anything that moves on hover. It reads
 * src/, so nothing has to be built first.
 *
 *   node scripts/shot.ts button state --out /tmp/shots --width 1280,390 --density compact --surface panels
 *
 * CHROMIUM names the browser; without it, `chromium` on the PATH.
 */
import { execFileSync } from "node:child_process";
import { globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright-core";
import { createServer } from "vite";
import type { Contract, Example } from "../src/contract.ts";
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
            /\b(id|for|name|href="#|commandfor|popovertarget|aria-describedby|aria-labelledby|aria-controls|list)="([^"]+)"/g,
            (all, key: string, value: string) =>
              `${key}="${value
                .split(" ")
                .map((v) => `${v}-${theme}`)
                .join(" ")}"`,
          )
          .replace(/href="#([^"]+)"/g, `href="#$1-${theme}"`);
        return `<h2 style="font:400 12px/20px sans-serif;opacity:.7;margin:32px 0 12px">${e.name}</h2><div${frame}>${html}</div>`;
      })
      .join("")}</section>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${contract.title}</title>
<meta name="viewport" content="width=device-width"><style>${styles}</style>
<style>body{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,560px),1fr))}</style></head>
<body>${specimen("dark")}${specimen("light")}</body></html>`;
};

const executablePath =
  process.env.CHROMIUM ??
  execFileSync("sh", ["-c", "command -v chromium"], { encoding: "utf8" }).trim();
const browser = await chromium.launch({ executablePath });
const axe = readFileSync(join(ROOT, "node_modules/axe-core/axe.min.js"), "utf8");
const out = resolve(values.out);
mkdirSync(out, { recursive: true });
let problems = 0;
const report = (name: string, width: number, text: string): void => {
  problems += 1;
  console.log(`${name} at ${width}: ${text}`);
};

try {
  for (const name of names) {
    const contract = await load<Contract>(`/src/components/${name}/${name}.contract.ts`);
    const list = await load<Example[]>(`/src/components/${name}/${name}.examples.tsx`);
    const file = join(out, `${name}.html`);
    writeFileSync(file, page(contract, list));
    for (const width of values.width.split(",").map(Number)) {
      const tab = await browser.newPage({ viewport: { width, height: 900 } });
      tab.on("pageerror", (e) => report(name, width, e.message));
      await tab.goto(`file://${file}`);
      await tab.evaluate(() => document.fonts.ready);
      if (!values.check) {
        const suffix = [width, values.density, values.surface, values.focus]
          .filter(Boolean)
          .join("-");
        const target = join(out, `${name}-${suffix}.png`);
        await tab.locator("body").screenshot({ path: target });
        console.log(target);
      }
      const wide = await tab.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (wide > 0) report(name, width, `the page scrolls ${wide}px sideways`);
      await tab.evaluate(axe);
      const { violations } = await tab.evaluate(() =>
        // The page is made of fragments, so what only a whole page can have is left out.
        // @ts-expect-error axe comes from the script above
        window.axe.run(document, {
          rules: {
            region: { enabled: false },
            "landmark-one-main": { enabled: false },
            "page-has-heading-one": { enabled: false },
            "heading-order": { enabled: false },
            "landmark-unique": { enabled: false },
            "landmark-no-duplicate-banner": { enabled: false },
            "landmark-no-duplicate-contentinfo": { enabled: false },
            "landmark-banner-is-top-level": { enabled: false },
            "landmark-contentinfo-is-top-level": { enabled: false },
            "landmark-no-duplicate-main": { enabled: false },
            "landmark-main-is-top-level": { enabled: false },
          },
        }),
      );
      for (const v of violations)
        for (const n of v.nodes.slice(0, 4))
          report(name, width, `${v.id}: ${n.html.slice(0, 160)} (${n.any[0]?.message ?? v.help})`);

      // Nothing moves under the pointer.
      const targets = await tab.$$(
        "a[href], button, label, summary, [class*=fp-][data-variant] a, li",
      );
      for (const el of targets.slice(0, 80)) {
        if (!(await el.isVisible())) continue;
        const rects = () =>
          tab.evaluate(() =>
            [...document.querySelectorAll("[class*=fp-]")].map((e) => {
              const r = e.getBoundingClientRect();
              return [r.x, r.y, r.width, r.height].map(Math.round).join();
            }),
          );
        await tab.mouse.move(0, 0);
        await el.scrollIntoViewIfNeeded();
        const before = await rects();
        await el.hover({ force: true, timeout: 2000 }).catch(() => {});
        const after = await rects();
        const moved = before.findIndex((r, i) => r !== after[i]);
        if (moved >= 0) {
          report(
            name,
            width,
            `something moves when the pointer is on ${(await el.evaluate((e) => e.outerHTML)).slice(0, 120)}`,
          );
          break;
        }
      }
      await tab.close();
    }
  }
} finally {
  await browser.close();
  await vite.close();
}
console.log(problems ? `${problems} problems` : "No problems found");
process.exitCode = problems ? 1 : 0;
