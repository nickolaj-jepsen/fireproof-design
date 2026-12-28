/**
 * Installs the package as npm would serve it into a Vite, a Next and a few Astro projects, builds each, and checks
 * what arrives. A workspace link hides what goes wrong here: files left out of the package, exports that point
 * nowhere, CSS that Node refuses to import, styles that are dropped or never left out.
 *
 *   node tests/consumers/run.ts          all of them
 *   node tests/consumers/run.ts next     one of them. The folder is kept and printed when it fails.
 */
import { execFile, execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  globSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const HERE = import.meta.dirname;
const ROOT = join(HERE, "../..");
const dir = mkdtempSync(join(tmpdir(), "fireproof-consumers-"));

const all = (cwd: string, pattern: string): string =>
  globSync(pattern, { cwd })
    .map((f) => readFileSync(join(cwd, f), "utf8"))
    .join("\n");

interface Check {
  /** The folder it starts from, when that is another one than its name. */
  from?: string;
  /** Has a page for each Astro example of the docs, as it is shown there. */
  examples?: boolean;
  /** Has a file for each React example of the docs, for its types. No page imports them. */
  reactExamples?: boolean;
  /** What was built, from the project's folder. */
  out: string;
  html?: string[];
  /** Text the scripts sent to the browser must not have. */
  notInScripts?: string[];
  /** For a page: what must be in its HTML, or in a stylesheet or script it loads, and what must not. */
  pages?: Record<string, { has: string[]; not: string[] }>;
}
const BUTTON = '<button type="button" class="fp-button" data-variant="primary">Save</button>';
const projects: Record<string, Check> = {
  vite: { out: "dist", reactExamples: true },
  astro: {
    out: "dist",
    html: [
      BUTTON,
      "color:var(--fp-code-string)",
      '<span class="fp-code-name">src/size.ts</span>',
      '<td data-align="end">21 g</td>',
    ],
    notInScripts: ["fp-button"],
    // Each page loads the styles and scripts of what is drawn on it, and nothing for what another page draws.
    pages: {
      "index.html": { has: [".fp-button", ".fp-state"], not: [".fp-item", "data-fp-copy"] },
      "copy/index.html": {
        has: [
          ".fp-item",
          ".fp-copy",
          "[data-fp-copy]",
          'class="fp-item mine"',
          'aria-describedby="title-hint"',
          'aria-describedby="height-hint"',
        ],
        not: [".fp-button", ".fp-state", "[data-fp-filter]", "[data-fp-tabs]", 'fp-item-meta"'],
      },
    },
  },
  "astro-react": {
    out: "dist",
    html: [
      BUTTON,
      "color:var(--fp-code-string)",
      '<span class="fp-code-name">src/size.ts</span>',
      '<td data-align="end">21 g</td>',
      'value="4K"/>The largest</label>',
    ],
    notInScripts: ["fp-state", "fp-segmented"],
  },
  // Under the strictest types that Astro has a preset for.
  examples: { from: "astro", out: "dist", examples: true },
  next: {
    out: "out",
    html: [
      BUTTON,
      "localStorage.getItem",
      'data-variant="underline" href="/"',
      "color:var(--fp-code-string)",
      '<span class="fp-code-name">src/size.ts</span>',
      '<td data-align="end">21 g</td>',
    ],
    // Written only by server components. The shared scripts name a few classes themselves, such as fp-gallery-item.
    notInScripts: ["fp-list", "fp-radio", "fp-code", "codeToTokens"],
  },
};

/** The HTML of a page and all it loads, also what a script imports. */
function loaded(out: string, page: string): string {
  const seen = new Set<string>();
  const add = (text: string): string =>
    [
      text,
      ...[...text.matchAll(/[\w.-]+\.(?:css|js)\b/g)].map(([name]) => {
        if (seen.has(name)) return "";
        seen.add(name);
        return add(all(out, `**/${name}`));
      }),
    ].join("\n");
  return add(readFileSync(join(out, page), "utf8"));
}

interface Component {
  name: string;
  scripts?: string[];
  examples: { astro: string; react: string }[];
}
const components = (): Component[] =>
  JSON.parse(
    readFileSync(join(ROOT, "packages/design/dist/components.json"), "utf8"),
  ) as Component[];

function addExamples(cwd: string): void {
  for (const { name, examples } of components())
    for (const [i, { astro }] of examples.entries())
      writeFileSync(join(cwd, `src/pages/${name}-${i}.astro`), astro);
  const config = join(cwd, "tsconfig.json");
  writeFileSync(config, readFileSync(config, "utf8").replace("/strict", "/strictest"));
}

function addReactExamples(cwd: string): void {
  mkdirSync(join(cwd, "src/examples"));
  for (const { name, examples } of components())
    for (const [i, { react }] of examples.entries()) {
      const tags = [...new Set([...react.matchAll(/<([A-Z]\w*)/g)].map(([, tag]) => tag))];
      // The site makes this one, as the guide for code says.
      const highlight = react.includes("highlight={highlight}")
        ? 'import type { highlighter } from "@fireproofed/design/shiki";\ndeclare const highlight: ReturnType<typeof highlighter>;\n'
        : "";
      writeFileSync(
        join(cwd, `src/examples/${name}-${i}.tsx`),
        `import { ${tags.join(", ")} } from "@fireproofed/design/react";\n${highlight}\nexport default (\n${react}\n);\n`,
      );
    }
}

async function consume(name: string, check: Check, tarball: string): Promise<string[]> {
  const cwd = join(dir, name);
  cpSync(join(HERE, check.from ?? name), cwd, { recursive: true });
  if (check.examples) addExamples(cwd);
  if (check.reactExamples) addReactExamples(cwd);
  const file = join(cwd, "package.json");
  const pkg = JSON.parse(readFileSync(file, "utf8")) as { dependencies: Record<string, string> };
  pkg.dependencies["@fireproofed/design"] = `file:${tarball}`;
  writeFileSync(file, JSON.stringify(pkg, null, 2));
  // A folder of its own is its own workspace, so nothing is found by accident.
  writeFileSync(
    join(cwd, "pnpm-workspace.yaml"),
    "packages: ['.']\nallowBuilds:\n  esbuild: true\n  sharp: true\n",
  );
  const env = {
    ...process.env,
    CI: "1",
    NEXT_TELEMETRY_DISABLED: "1",
    ASTRO_TELEMETRY_DISABLED: "1",
  };
  for (const args of [
    ["install", "--prefer-offline", "--no-frozen-lockfile"],
    ["run", "build"],
  ]) {
    try {
      await run("pnpm", args, { cwd, env, maxBuffer: 1 << 26 });
    } catch (error) {
      const { stdout, stderr } = error as { stdout: string; stderr: string };
      return [`pnpm ${args.join(" ")} failed\n${stdout}\n${stderr}`];
    }
  }
  const out = join(cwd, check.out);
  const css = all(out, "**/*.css");
  const html = all(out, "**/*.html").replaceAll(/<!--.*?-->/g, "");
  const js = all(out, "**/*.js");
  const problems: string[] = [];
  const expect = (ok: boolean, text: string): void => {
    if (!ok) problems.push(text);
  };
  // Astro writes a small one into the page itself.
  expect((css + html).includes(".fp-button"), "the stylesheet of a used component is missing");
  if (!check.examples)
    expect(!css.includes(".fp-notice"), "the stylesheet of an unused component is there");
  expect(css.includes("--fp-text"), "the tokens are missing");
  expect(css.indexOf("@layer fp.reset") >= 0, "the layers are missing");
  expect(globSync("**/*.woff2", { cwd: out }).length > 0, "no font was copied");
  const installed = join(cwd, "node_modules/@fireproofed/design");
  for (const file of ["dist/AGENTS.md", "dist/components.json", "dist/tokens.json"])
    expect(existsSync(join(installed, file)), `${file} is missing from the packed package`);
  for (const h of check.html ?? []) expect(html.includes(h), `the HTML lacks ${h}`);
  for (const t of check.notInScripts ?? [])
    expect(!js.includes(t), `the scripts hold ${t}, so a server component was sent to the browser`);
  // Not each example of a component needs its script, such as a slider that doesn't show its value.
  for (const { name, scripts } of check.examples ? components() : [])
    if (scripts?.length)
      expect(
        all(out, `${name}-*/index.html`).includes('<script type="module"'),
        `no page with a ${name} loads its script`,
      );
  for (const [page, { has, not }] of Object.entries(check.pages ?? {})) {
    const text = loaded(out, page);
    for (const h of has) expect(text.includes(h), `${page} loads nothing with ${h}`);
    for (const n of not) expect(!text.includes(n), `${page} loads ${n}, which it doesn't use`);
  }
  return problems;
}

const names = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(projects);
execFileSync("pnpm", ["--filter", "@fireproofed/design", "build"], { cwd: ROOT, stdio: "inherit" });
execFileSync("pnpm", ["pack", "--pack-destination", dir], {
  cwd: join(ROOT, "packages/design"),
  stdio: "ignore",
});
const tarball = join(dir, globSync("*.tgz", { cwd: dir })[0] ?? "");

const results = await Promise.all(
  names.map(async (name) => {
    const check = projects[name];
    if (!check) return { name, problems: ["there is no such project"] };
    const start = performance.now();
    const problems = await consume(name, check, tarball);
    const time = `${((performance.now() - start) / 1000).toFixed(0)} s`;
    console.log(
      `${name}: ${problems.length ? `failed\n  ${problems.join("\n  ")}` : "fine"} (${time})`,
    );
    return { name, problems };
  }),
);
if (results.some((r) => r.problems.length)) {
  console.log(`Kept in ${dir}`);
  process.exitCode = 1;
} else rmSync(dir, { recursive: true });
