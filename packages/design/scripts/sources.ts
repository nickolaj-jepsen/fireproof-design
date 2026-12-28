/** What dist/ is made from, so that a test can tell when it is old. */
import { globSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");

/** Has the time at which the last build read the sources, and their names. */
export const STAMP = join(ROOT, ".cache/built");

/** Without guides and examples: they are in dist/ too, but no browser test reads them there. */
export const sources = (): string[] =>
  globSync(["{src,tokens,fonts}/**/*.*", "scripts/{agents,build,css,tokens}.ts"], {
    cwd: ROOT,
  }).filter((file) => !/\.md$|\.examples\./.test(file));
