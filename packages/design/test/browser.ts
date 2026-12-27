/** A page in a real browser, with the stylesheets and scripts of `dist`. */
import { readFileSync } from "node:fs";
import { extname, join } from "node:path";
import type { Browser, Page } from "playwright-core";
import { BROWSER_ENGINE, launchBrowser } from "../scripts/chromium.ts";
import { themeInit } from "../src/scripts/theme.ts";

const DIST = join(import.meta.dirname, "../dist");
export const SITE = "https://fp.test";
const TYPES: Record<string, string> = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".woff2": "font/woff2",
};

/** A browser that has opened a page before, so the first test doesn't wait for that. */
export async function launch(): Promise<Browser> {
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
