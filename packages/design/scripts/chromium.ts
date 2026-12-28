import { spawnSync } from "node:child_process";
import { type Browser, chromium, firefox, webkit } from "playwright-core";

export type Engine = "chromium" | "firefox" | "webkit";

/** The browser engine for pictures and tests: `chromium`, `firefox`, or `webkit`. */
export const BROWSER_ENGINE: Engine = (() => {
  const value = process.env.BROWSER ?? "chromium";
  if (value === "chromium" || value === "firefox" || value === "webkit") return value;
  throw new Error(`Unknown BROWSER "${value}". Use chromium, firefox, or webkit.`);
})();

/** The browser for the pictures and the tests: what CHROMIUM names, or `chromium` on the PATH. Empty without one. */
export const CHROMIUM =
  process.env.CHROMIUM ||
  spawnSync("sh", ["-c", "command -v chromium"], { encoding: "utf8" }).stdout.trim();

export async function launchBrowser(): Promise<Browser> {
  if (BROWSER_ENGINE === "firefox")
    return firefox.launch({
      ...(process.env.FIREFOX && { executablePath: process.env.FIREFOX }),
      timeout: 30_000,
    });
  if (BROWSER_ENGINE === "webkit")
    return webkit.launch({
      ...(process.env.WEBKIT && { executablePath: process.env.WEBKIT }),
      timeout: 30_000,
    });
  return chromium.launch({
    ...(CHROMIUM && { executablePath: CHROMIUM }),
    // Also without a window, Chromium draws at the pace of the X server it finds. With the screen off that is 1 frame in
    // 3 seconds, and whatever waits for one runs out of time.
    env: { ...process.env, DISPLAY: undefined },
    timeout: 30_000,
  });
}
