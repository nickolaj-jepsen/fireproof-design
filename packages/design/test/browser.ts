/** A page in a real browser, with the stylesheets and scripts of `dist`. */
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import type { Browser, Page } from "playwright-core";
import { BROWSER_ENGINE, launchBrowser } from "../scripts/chromium.ts";
import { sources, STAMP } from "../scripts/sources.ts";
import type { Example } from "../src/contract.ts";
import { themeInit } from "../src/scripts/theme.ts";

const ROOT = join(import.meta.dirname, "..");
const DIST = join(ROOT, "dist");
export const SITE = "https://fp.test";
const TYPES: Record<string, string> = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".woff2": "font/woff2",
};

const lists = import.meta.glob<{ default: Example[] }>("../src/components/*/*.examples.tsx");

/** The HTML of a component's example. */
export const example = async (component: string, name: string): Promise<string> => {
  const all = await lists[`../src/components/${component}/${component}.examples.tsx`]?.();
  const found = all?.default.find((e) => e.name === name);
  if (!found) throw new Error(`${component} has no example named ${name}`);
  return found.html;
};

/** Stops when `dist` is older than what it is made from, where the tests would pass or fail for the code of before. */
function expectBuilt(): void {
  const built = existsSync(DIST) && existsSync(STAMP) ? statSync(STAMP).mtimeMs : 0;
  const changed =
    sources().find((file) => statSync(join(ROOT, file)).mtimeMs > built) ??
    readFileSync(STAMP, "utf8")
      .split("\n")
      .find((file) => !existsSync(join(ROOT, file)));
  if (changed)
    throw new Error(`dist/ is older than the change in ${changed}. Run: node scripts/build.ts`);
}

/** A browser that has opened a page before, so the first test doesn't wait for that. */
export async function launch(): Promise<Browser> {
  expectBuilt();
  const browser = await launchBrowser();
  const page = await browser.newPage();
  await page.close();
  return browser;
}

interface Options {
  path?: string;
  head?: string;
  /** What runs in the page. All the shared scripts, unless set. */
  script?: string;
  /** Files besides those in `dist`, by their path. */
  files?: Record<string, string>;
}

/** A page with this in its body. */
export async function openPage(
  browser: Browser,
  body: string,
  { path = "/", head = "", script = "/scripts/auto.js", files = {} }: Options = {},
): Promise<Page> {
  const context = await browser.newContext(
    BROWSER_ENGINE === "chromium" ? { permissions: ["clipboard-read", "clipboard-write"] } : {},
  );
  const page = await context.newPage();
  page.setDefaultTimeout(3000);
  await page.route(`${SITE}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    if (!extname(pathname))
      return route.fulfill({
        contentType: "text/html",
        body: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Test</title><script>${themeInit}</script>
<link rel="stylesheet" href="/css/all.css">${head}</head><body>${body}
<script type="module" src="${script}"></script></body></html>`,
      });
    return route.fulfill({
      contentType: TYPES[extname(pathname)] ?? "text/plain",
      // The same files from another address, as Astro serves some of them while developing.
      body: files[pathname] ?? readFileSync(join(DIST, pathname.replace("/again/", "/"))),
    });
  });
  await page.goto(SITE + path);
  return page;
}

/** Waits until what fades or moves is where it goes. What has closed is only then out of sight. */
export const settle = (page: Page): Promise<unknown> =>
  page.evaluate(() =>
    Promise.allSettled(
      document
        .getAnimations()
        .filter((a) => a instanceof CSSTransition)
        .map(({ finished }) => finished),
    ),
  );

/** Waits until the large view of a gallery is open, and its picture has got there. Before that, no key or click reaches it. */
export const enlarged = (page: Page): Promise<unknown> =>
  page.waitForFunction(
    () =>
      document.querySelector("[data-fp-gallery-view]:modal") &&
      !document.documentElement.matches(":active-view-transition"),
  );

/** Where each of these elements is on the page. */
export const boxes = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((all) =>
    all.map((e) => {
      const { left, right, top, bottom } = e.getBoundingClientRect();
      return { left, right, top, bottom };
    }),
  );
