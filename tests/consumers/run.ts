/**
 * Installs the package as npm would serve it into a Vite, an Astro and a Next project, builds each, and checks
 * what arrives. A workspace link hides what goes wrong here: files left out of the package, exports that point
 * nowhere, CSS that Node refuses to import, styles that are dropped or never left out.
 *
 *   node tests/consumers/run.ts          all three
 *   node tests/consumers/run.ts next     one of them. The folder is kept and printed when it fails.
 */
import { execFile, execFileSync } from "node:child_process";
import { cpSync, globSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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
  /** What was built, from the project's folder. */
  out: string;
  html?: string[];
  /** Text the scripts sent to the browser must not have. */
  notInScripts?: string[];
}
const BUTTON = '<button type="button" class="fp-button" data-variant="primary">Save</button>';
const projects: Record<string, Check> = {
  vite: { out: "dist" },
  astro: {
    out: "dist",
    html: [
      BUTTON,
      "color:var(--fp-code-string)",
      '<span class="fp-code-name">src/size.ts</span>',
      '<td data-align="end">21 g</td>',
      'value="4K"/>The largest</label>',
    ],
    notInScripts: ["fp-button"],
  },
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
    notInScripts: ["fp-button", "fp-list", "fp-radio", "fp-code", "codeToTokens"],
  },
};

async function consume(name: string, check: Check, tarball: string): Promise<string[]> {
  const cwd = join(dir, name);
  cpSync(join(HERE, name), cwd, { recursive: true });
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
  expect(css.includes(".fp-button"), "the stylesheet of a used component is missing");
  expect(!css.includes(".fp-notice"), "the stylesheet of an unused component is there");
  expect(css.includes("--fp-text"), "the tokens are missing");
  expect(css.indexOf("@layer fp.reset") >= 0, "the layers are missing");
  expect(globSync("**/*.woff2", { cwd: out }).length > 0, "no font was copied");
  for (const h of check.html ?? []) expect(html.includes(h), `the HTML lacks ${h}`);
  for (const t of check.notInScripts ?? [])
    expect(!js.includes(t), `the scripts hold ${t}, so a server component was sent to the browser`);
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
