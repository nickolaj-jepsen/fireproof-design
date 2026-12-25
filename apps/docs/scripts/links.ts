/** Follows every link inside the built site: the page has to exist, and so does the id after a #. */
import { existsSync, globSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(import.meta.dirname, "../dist");
const BASE = "/fireproof-design";
const problems: string[] = [];
const text = new Map<string, string>();
const read = (file: string): string => {
  const known = text.get(file) ?? readFileSync(file, "utf8");
  text.set(file, known);
  return known;
};

const pages = globSync("**/*.html", { cwd: OUT });
for (const page of pages) {
  const html = read(join(OUT, page)).replaceAll(/<pre[\s\S]*?<\/pre>/g, "");
  for (const [, href = ""] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    // Examples link to ids that stand for pages, and only what is on this site can be followed.
    if (!href.startsWith(BASE)) continue;
    const [path = "", id] = href.slice(BASE.length).split("#");
    const file = join(
      OUT,
      path.endsWith("/") || path === "" ? `${path}index.html` : (path.split("?")[0] ?? ""),
    );
    if (!existsSync(file)) problems.push(`${page}: ${href} does not exist`);
    else if (id && !read(file).includes(`id="${id}"`))
      problems.push(`${page}: ${href} has no such id`);
  }
}
console.log(
  problems.length
    ? [...new Set(problems)].join("\n")
    : `${pages.length} pages, every link leads somewhere`,
);
process.exitCode = problems.length ? 1 : 0;
