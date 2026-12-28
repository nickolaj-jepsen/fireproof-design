/**
 * Builds dist/: tokens and component CSS under fixed names, the Astro and React components, the scripts, and
 * components.json, which describes every component for the docs, for agents and for other frameworks.
 */
import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  globSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { registerHooks } from "node:module";
import { basename, dirname, join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { parseSync } from "oxc-parser";
import type { Contract, Example } from "../src/contract.ts";
import { iconSvg, icons, type IconName } from "../src/icons.ts";
import { agentsMd, componentMd, type Component } from "./agents.ts";
import { reactFiles, sheet, writeTypes } from "./css.ts";
import { sources, STAMP } from "./sources.ts";
import { failures, paletteCss, tokensCss, tokensJson } from "./tokens.ts";

const ROOT = join(import.meta.dirname, "..");
const SRC = join(ROOT, "src");
/**
 * Each build writes to a folder of its own, and moves what changed to dist/ at the end. So a docs server or a test can
 * read dist/ meanwhile, 2 builds don't meet, and one that fails leaves the last good one. It is in the package, because
 * the examples it runs import React.
 */
mkdirSync(join(ROOT, ".cache"), { recursive: true });
const DIST = mkdtempSync(join(ROOT, ".cache/dist-"));
process.on("exit", () => rmSync(DIST, { recursive: true, force: true }));
for (const signal of ["SIGINT", "SIGTERM"] as const) process.on(signal, () => process.exit(1));
const { homepage, name: PACKAGE } = JSON.parse(
  readFileSync(join(ROOT, "package.json"), "utf8"),
) as { homepage: string; name: string };

const write = (file: string, text: string): void => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};
const read = (file: string): string => readFileSync(file, "utf8");

const madeFrom = sources();
const failed = failures();
if (failed.length) throw new Error(`Contrast:\n${failed.join("\n")}`);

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
const compiled = await sheet();
// tsc needs them, further down.
writeTypes(compiled);
for (const { name, file, ...out } of compiled) {
  classes[name] = out.classes;
  css(name, out.css);
  sheets[name] = out.css.slice(out.css.indexOf("@layer fp.components"));
  // The class map React uses. Importing it brings the stylesheet along.
  write(
    join(DIST, `${file}.js`),
    `import "../../css/${name}.css";\nexport default ${JSON.stringify(out.classes, null, 2)};\n`,
  );
}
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
execFileSync("node_modules/.bin/tsc", ["-p", "tsconfig.build.json", "--outDir", DIST], {
  cwd: ROOT,
  stdio: "inherit",
});
const index = reactFiles()
  .map((f) => `export * from "./${f.replace(/\.tsx$/, ".js")}";\n`)
  .join("");
write(join(DIST, "index.js"), index);
const types = `export type { Labelled } from "./control.js";
export type { Current, LinkElement, Option } from "./lib.js";
`;
write(join(DIST, "index.d.ts"), index + types);
for (const file of globSync("{components/*/*,*}.js", { cwd: DIST })) {
  if (file.endsWith(".module.css.js")) continue;
  const text = read(join(DIST, file));
  write(join(DIST, file), text.replace(/(from "\.[^"]*\.module\.css)"/g, '$1.js"'));
}

// ---- Astro components. They ship as they are written, each at a path of its own, and the site that uses one compiles it.
for (const file of globSync("components/*/[A-Z]*.astro", { cwd: SRC })) {
  const text = read(join(SRC, file)).replaceAll(
    /((?:from|import) ")(\.[^"]+)"/g,
    (_, start: string, path: string) => {
      const name = basename(path);
      if (name.endsWith(".module.css"))
        return `${start}../css/${name.replace(".module.css", ".css")}"`;
      if (name.endsWith(".astro")) return `${start}./${name}"`;
      const from = relative(SRC, join(SRC, dirname(file), path));
      if (from.endsWith(".ts")) return `${start}../${from.replace(/\.ts$/, ".js")}"`;
      throw new Error(`${file} imports ${path}, which has no place in dist/astro`);
    },
  );
  write(join(DIST, "astro", basename(file)), text);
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

interface Node {
  type: string;
  start: number;
  end: number;
  [key: string]: unknown;
}

/**
 * The source of each `react:` in an examples file. What the file shares between its examples, such as a style, is
 * written out in each of them, so that one can be copied by itself.
 */
function reactSources(file: string): string[] {
  const text = read(file);
  const { program, errors } = parseSync(file, text);
  if (errors.length) throw new Error(`${file}: ${errors[0]?.message}`);

  const shared = new Map<string, { type: string; source: string }>();
  for (const statement of program.body) {
    // The drawings that stand for pictures are long. A page has an address there.
    if (
      statement.type === "ImportDeclaration" &&
      statement.source.value.endsWith("/pictures.examples.ts")
    )
      for (const { local } of statement.specifiers)
        shared.set(local.name, { type: "Literal", source: address(local.name) });
    if (statement.type !== "VariableDeclaration") continue;
    for (const { id, init } of statement.declarations) {
      if (id.type !== "Identifier" || !init) continue;
      const value = init.type === "TSAsExpression" ? init.expression : init;
      const source = text
        .slice(value.start, value.end)
        .replaceAll(/\s*\n\s*/g, " ")
        .replaceAll(/, }/g, " }")
        .replace(/^\[ (.*), \]$/, "[$1]");
      const fixed = text.slice(value.end, init.end) === " as const";
      shared.set(id.name, { type: value.type, source: fixed ? `(${source} as const)` : source });
    }
  }
  /** Where the names of shared things stand, and what to write there. */
  const uses = (node: unknown, out: { start: number; end: number; source: string }[] = []) => {
    if (Array.isArray(node)) for (const child of node) uses(child, out);
    if (typeof node !== "object" || node === null || Array.isArray(node)) return out;
    const n = node as Node;
    const inner = (n.type === "JSXExpressionContainer" ? n.expression : n) as Node;
    const found = inner.type === "Identifier" ? shared.get(inner.name as string) : undefined;
    if (found) {
      if (!["ObjectExpression", "ArrayExpression", "Literal"].includes(found.type))
        throw new Error(`${file}: ${inner.name as string} can't be written out in an example`);
      const at = found.type === "Literal" ? n : inner;
      out.push({ start: at.start, end: at.end, source: found.source });
      return out;
    }
    for (const [key, child] of Object.entries(n)) {
      // The name of a property is not a use of what has the same name.
      if ((key === "key" || key === "property") && !n.computed) continue;
      uses(child, out);
    }
    return out;
  };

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
      let raw = text.slice(start, end);
      for (const use of uses(n.value).toReversed())
        raw = raw.slice(0, use.start - start) + use.source + raw.slice(use.end - start);
      const indent = /\n( *)\S[^\n]*$/.exec(raw.trimEnd())?.[1]?.length ?? 0;
      found.push(raw.trim().replaceAll(`\n${" ".repeat(indent)}`, "\n"));
      return;
    }
    Object.values(node).forEach(visit);
  };
  visit(program);
  return found;
}

/** Takes off the 2 spaces that `<fp-example>` adds. Text in backticks that goes over lines keeps its own. */
const outdent = (text: string): string =>
  text
    .split(/(`[^`]*`)/)
    .map((part, i) => (i % 2 ? part : part.replaceAll("\n  ", "\n")))
    .join("");

const address = (picture: string): string =>
  `"/${picture.replaceAll(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}.webp"`;

/**
 * The source of each example in an Astro page, by name, with the imports it needs. A site imports each component from its
 * own path, so that a page brings the styles and scripts of what is on it and nothing else.
 */
function astroSources(file: string): Map<string, string> {
  const [, code = "", page = ""] = read(file).split(/^---$/m);
  const imports = [...code.matchAll(/^import (\w+) from "[^"]*\/(\w+\.astro)";$/gm)];
  const others = [...code.matchAll(/^(?:import [^;]*;|[^\n]+)$/gm)].filter(
    ([line]) => !/^import .*\.astro";$|(?:pictures|highlight)\.examples\.ts";$/.test(line),
  );
  if (others.length) throw new Error(`${file}: no source would show ${others.join(" ")}`);
  return new Map(
    [...page.matchAll(/^<fp-example name="([^"]+)">\n([\s\S]*?)^<\/fp-example>$/gm)].map(
      ([, name = "", body = ""]) => {
        const used = imports.filter(([, tag]) => new RegExp(`<${tag}\\b`).test(body));
        const lines = used.map(([, tag, at]) => `import ${tag} from "${PACKAGE}/astro/${at}";`);
        if (body.includes("highlight={highlight}"))
          lines.push('import { highlight } from "../highlight.ts";');
        // The drawings that stand for pictures are long. A page has an address there.
        const source = outdent(body)
          .replaceAll(/\bsrc=\{(\w+)\}/g, (_, picture: string) => `src=${address(picture)}`)
          .replaceAll(/\bsrc: (\w+)/g, (_, picture: string) => `src: ${address(picture)}`);
        return [name, `---\n${lines.join("\n")}\n---\n\n${source.trim()}`];
      },
    ),
  );
}

const components: Component[] = await Promise.all(
  globSync("components/*/*.contract.ts", { cwd: SRC })
    .toSorted()
    .map(async (file) => {
      const stem = file.replace(/\.contract\.ts$/, "");
      const contract = await load<Contract>(`${stem}.contract.js`);
      const list = await load<Example[]>(`${stem}.examples.js`);
      const sources = reactSources(join(SRC, `${stem}.examples.tsx`));
      const pages = astroSources(join(SRC, `${stem}.examples.astro`));
      if (sources.length !== list.length || pages.size !== list.length)
        throw new Error(
          `${stem}: ${list.length} examples, ${sources.length} in React, ${pages.size} in Astro`,
        );
      return {
        ...contract,
        classes: classes[contract.name] ?? {},
        examples: list.map((example, i) => ({
          ...example,
          astro: pages.get(example.name) ?? "",
          react: sources[i] ?? "",
        })),
        guide: read(join(SRC, `${stem}.md`)),
      };
    }),
);
write(join(DIST, "components.json"), `${JSON.stringify(components, null, 2)}\n`);
write(join(DIST, "tokens.json"), tokensJson());

// ---- For agents, and for reading in an editor
/** The templates are on the site only. */
const toSite = (text: string): string =>
  text.replaceAll(
    /\]\([./]+\/apps\/docs\/src\/templates\/([\w-]+)\.tsx\)/g,
    `](${homepage}templates/$1/)`,
  );
for (const file of globSync("*.md", { cwd: join(ROOT, "docs") }))
  write(
    join(DIST, "docs", file),
    toSite(read(join(ROOT, "docs", file))).replaceAll(
      /\]\(\.\.\/src\/components\/[\w-]+\/([\w-]+\.md)\)/g,
      "](components/$1)",
    ),
  );
for (const c of components)
  write(join(DIST, "docs/components", `${c.name}.md`), toSite(componentMd(c)));
write(join(DIST, "AGENTS.md"), agentsMd(components));

// The links are written for the repository and rewritten above. One that still leaves the package is broken there, even
// when it leads to a file here.
const broken = globSync("**/*.md", { cwd: DIST }).flatMap((file) =>
  [
    ...read(join(DIST, file))
      .replaceAll(/^```[\s\S]*?^```$/gm, "")
      .matchAll(/\]\(([^)#\s]+)/g),
  ]
    .map(([, to = ""]) => to)
    .filter((to) => {
      const target = join(DIST, dirname(file), to);
      return !/^[a-z]+:/.test(to) && !(target.startsWith(join(DIST, "/")) && existsSync(target));
    })
    .map((to) => `${file}: ${to}`),
);
if (broken.length) throw new Error(`Links that lead nowhere in the package:\n${broken.join("\n")}`);

// What only the build needs does not ship.
for (const file of globSync("{components/*/*.{contract,examples}.*,contract.*}", { cwd: DIST }))
  rmSync(join(DIST, file));
cpSync(join(ROOT, "../../LICENSE"), join(ROOT, "LICENSE"));

// ---- Over to dist/
const PUBLIC = join(ROOT, "dist");
const filesIn = (dir: string): string[] =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)));
mkdirSync(PUBLIC, { recursive: true });
const made = new Set(filesIn(DIST));
for (const file of made) {
  const [from, to] = [join(DIST, file), join(PUBLIC, file)];
  if (existsSync(to) && readFileSync(to).equals(readFileSync(from))) continue;
  mkdirSync(dirname(to), { recursive: true });
  renameSync(from, to);
}
for (const file of filesIn(PUBLIC))
  if (!made.has(file)) rmSync(join(PUBLIC, file), { force: true });
// For test/browser.ts. A file that stays the same in dist/ keeps its old time, so those can't tell.
const started = new Date(performance.timeOrigin);
write(STAMP, madeFrom.join("\n"));
utimesSync(STAMP, started, started);

const size = (name: string): string =>
  `${(read(join(PUBLIC, "css", `${name}.css`)).length / 1024).toFixed(1)} kB`;
console.log(
  `${components.length} components, all.css ${size("all")}, core.css ${size("core")} → ${relative(process.cwd(), PUBLIC) || "."}`,
);
