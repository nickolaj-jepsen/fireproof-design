/**
 * Builds dist/: tokens and component CSS under fixed names, the React components, the scripts, and
 * components.json, which describes every component for the docs, for agents and for other frameworks.
 */
import { execFileSync } from "node:child_process";
import { cpSync, globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { parseSync } from "oxc-parser";
import type { Contract, Example } from "../src/contract.ts";
import { iconSvg, icons, type IconName } from "../src/icons.ts";
import { agentsMd, componentMd, type Component } from "./agents.ts";
import { reactFiles, sheet, writeTypes } from "./css.ts";
import { failures, paletteCss, tokensCss, tokensJson } from "./tokens.ts";

const ROOT = join(import.meta.dirname, "..");
const SRC = join(ROOT, "src");
const DIST = join(ROOT, "dist");

const write = (file: string, text: string): void => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};
const read = (file: string): string => readFileSync(file, "utf8");

const failed = failures();
if (failed.length) throw new Error(`Contrast:\n${failed.join("\n")}`);

rmSync(DIST, { recursive: true, force: true });

// ---- CSS
const css = (name: string, text: string): void => write(join(DIST, "css", `${name}.css`), text);
const base = read(join(SRC, "css/base.css"));
const layerLine = tokensCss().slice(0, tokensCss().indexOf("\n") + 1);
css("tokens", tokensCss());
css("palette", paletteCss());
css("fonts", read(join(SRC, "css/fonts.css")));
css("base", `${layerLine}\n${base}`);

const classes: Record<string, Record<string, string>> = {};
const sheets: Record<string, string> = {};
for (const { name, file, ...out } of await sheet()) {
  classes[name] = out.classes;
  css(name, out.css);
  sheets[name] = out.css.slice(out.css.indexOf("@layer fp.components"));
  // The class map React uses. Importing it brings the stylesheet along.
  write(
    join(DIST, `${file}.js`),
    `import "../../css/${name}.css";\nexport default ${JSON.stringify(out.classes, null, 2)};\n`,
  );
}
await writeTypes();
const body = (text: string): string => text.slice(text.indexOf("\n") + 1).trim();
css("core", `${layerLine}\n${body(tokensCss())}\n\n${base.trim()}\n`);
// What a component builds on comes before it, as in the imports of the React components.
const uses = async (name: string): Promise<readonly string[]> =>
  (await import(join(SRC, `components/${name}/${name}.contract.ts`))).default.uses ?? [];
const ordered = new Set<string>();
async function place(name: string): Promise<void> {
  if (ordered.has(name)) return;
  for (const other of await uses(name)) await place(other);
  ordered.add(name);
}
for (const name of Object.keys(sheets)) await place(name);
const parts = [...ordered].map((name) => sheets[name]).join("\n");
css("all", `${layerLine}\n${body(tokensCss())}\n\n${base.trim()}\n\n${parts}`);

// ---- Fonts and icons
cpSync(join(ROOT, "fonts"), join(DIST, "fonts"), { recursive: true });
for (const name of Object.keys(icons) as IconName[])
  write(join(DIST, "icons", `${name}.svg`), `${iconSvg(name)}\n`);

// ---- JavaScript and types
execFileSync("node_modules/.bin/tsc", ["-p", "tsconfig.build.json"], {
  cwd: ROOT,
  stdio: "inherit",
});
const index = reactFiles()
  .map((f) => `export * from "./${f.replace(/\.tsx$/, ".js")}";\n`)
  .join("");
write(join(DIST, "index.js"), index);
write(join(DIST, "index.d.ts"), index);
for (const file of globSync("components/*/*.js", { cwd: DIST })) {
  if (file.endsWith(".module.css.js")) continue;
  const text = read(join(DIST, file));
  write(join(DIST, file), text.replace(/(from "\.[^"]*\.module\.css)"/g, '$1.js"'));
}

// ---- components.json, from the contracts and examples just compiled
registerHooks({
  load(url, context, next) {
    if (url.endsWith(".css")) return { format: "module", source: "", shortCircuit: true };
    return next(url, context);
  },
});
const load = async <T>(file: string): Promise<T> =>
  ((await import(pathToFileURL(join(DIST, file)).href)) as { default: T }).default;

/** The source of each `react:` in an examples file, as it was written. */
function reactSources(file: string): string[] {
  const text = read(file);
  const { program, errors } = parseSync(file, text);
  if (errors.length) throw new Error(`${file}: ${errors[0]?.message}`);
  const found: string[] = [];
  const visit = (node: unknown): void => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (typeof node !== "object" || node === null) return;
    const n = node as {
      type?: string;
      key?: { name?: string };
      value?: { type: string; start: number; end: number };
    };
    if (n.type === "Property" && n.key?.name === "react" && n.value) {
      let { start, end } = n.value;
      if (n.value.type === "ParenthesizedExpression") {
        start += 1;
        end -= 1;
      }
      const raw = text.slice(start, end);
      const indent = /\n( *)\S[^\n]*$/.exec(raw.trimEnd())?.[1]?.length ?? 0;
      found.push(raw.trim().replaceAll(`\n${" ".repeat(indent)}`, "\n"));
      return;
    }
    Object.values(node).forEach(visit);
  };
  visit(program);
  return found;
}

const components: Component[] = await Promise.all(
  globSync("components/*/*.contract.ts", { cwd: SRC })
    .toSorted()
    .map(async (file) => {
      const stem = file.replace(/\.contract\.ts$/, "");
      const contract = await load<Contract>(`${stem}.contract.js`);
      const list = await load<Example[]>(`${stem}.examples.js`);
      const sources = reactSources(join(SRC, `${stem}.examples.tsx`));
      if (sources.length !== list.length)
        throw new Error(`${stem}: ${list.length} examples, ${sources.length} sources`);
      return {
        ...contract,
        classes: classes[contract.name] ?? {},
        examples: list.map((example, i) => ({ ...example, react: sources[i] ?? "" })),
        guide: read(join(SRC, `${stem}.md`)),
      };
    }),
);
write(join(DIST, "components.json"), `${JSON.stringify(components, null, 2)}\n`);
write(join(DIST, "tokens.json"), tokensJson());

// ---- For agents, and for reading in an editor
// The templates are on the site only.
const { homepage } = JSON.parse(read(join(ROOT, "package.json"))) as { homepage: string };
for (const file of globSync("*.md", { cwd: join(ROOT, "docs") }))
  write(
    join(DIST, "docs", file),
    read(join(ROOT, "docs", file)).replaceAll("](templates/", `](${homepage}templates/`),
  );
cpSync(join(ROOT, "GUIDE.md"), join(DIST, "GUIDE.md"));
for (const c of components) write(join(DIST, "docs/components", `${c.name}.md`), componentMd(c));
write(join(DIST, "AGENTS.md"), agentsMd(components));

// What only the build needs does not ship.
for (const file of globSync("{components/*/*.{contract,examples}.*,contract.*}", { cwd: DIST }))
  rmSync(join(DIST, file));
cpSync(join(ROOT, "../../LICENSE"), join(ROOT, "LICENSE"));

const size = (name: string): string =>
  `${(read(join(DIST, "css", `${name}.css`)).length / 1024).toFixed(1)} kB`;
console.log(
  `${components.length} components, all.css ${size("all")}, core.css ${size("core")} → ${relative(process.cwd(), DIST) || "."}`,
);
