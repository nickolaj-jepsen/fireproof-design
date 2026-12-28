import { existsSync, globSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, expect, test } from "vitest";
import icons from "../src/components/icon/icon.examples.tsx";
import { icons as drawings } from "../src/icons.ts";

const ROOT = join(import.meta.dirname, "..");

describe("guides", () => {
  test.for(globSync(["*.md", "docs/*.md", "src/components/*/*.md"], { cwd: ROOT }))(
    "every link in %s leads to a file",
    (file) => {
      const text = readFileSync(join(ROOT, file), "utf8");
      const links = [...text.matchAll(/\]\(([^)#]+)/g)].map((m) => m[1] ?? "");
      const gone = links.filter(
        (to) => !/^[a-z]+:/.test(to) && !existsSync(join(ROOT, dirname(file), to)),
      );
      expect(gone).toEqual([]);
    },
  );

  test.for([
    ...globSync(["*.md", "docs/*.md", "src/components/*/*.md"], { cwd: ROOT }),
    ...globSync("../../apps/docs/src/**/*.{astro,tsx}", { cwd: ROOT }),
  ])("%s has no style but custom properties", (file) => {
    const text = readFileSync(join(ROOT, file), "utf8");
    // Only a value the page works out, as in `style={`--swatch:${color}`}`, or in React `style={{ "--swatch": color }}`.
    const others = text
      .replaceAll(/\sstyle=\{`(?:--[\w-]+:[^;`]+;?)+`\}/g, "")
      .replaceAll(/\sstyle=\{\{ "--[\w-]+": \w+ \} as CSSProperties\}/g, "");
    expect(others.match(/\sstyle=.*/g) ?? []).toEqual([]);
  });

  test("the example of all icons has all of them", () => {
    const html = icons.map((e) => e.html).join("");
    const missing = Object.keys(drawings).filter((name) => !html.includes(`data-icon="${name}"`));
    expect(missing).toEqual([]);
  });
});
