import { spawnSync } from "node:child_process";

/** The browser for the pictures and the tests: what CHROMIUM names, or `chromium` on the PATH. Empty without one. */
export const CHROMIUM =
  process.env.CHROMIUM ||
  spawnSync("sh", ["-c", "command -v chromium"], { encoding: "utf8" }).stdout.trim();
