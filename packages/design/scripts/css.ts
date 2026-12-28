/**
 * Compiles a component's CSS Module to the names every page uses. In button.module.css, `.root` is
 * `.fp-button` and `.label` is `.fp-button-label`, so plain HTML, React and any other framework share one
 * stylesheet. `node scripts/css.ts` writes the types of the class names to .types/.
 */
import { existsSync, globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import postcss, { type AcceptedPlugin } from "postcss";
import localByDefault from "postcss-modules-local-by-default";
import scope from "postcss-modules-scope";
import { iconUrl, icons, type IconName } from "../src/icons.ts";
import { LAYERS } from "./tokens.ts";

const ROOT = join(import.meta.dirname, "..");
const SRC = join(ROOT, "src");

export function className(local: string, file: string): string {
  const name = basename(file).replace(/\.module\.css.*$/, "");
  return local === "root" ? `fp-${name}` : `fp-${name}-${local}`;
}

export interface Sheet {
  name: string;
  /** Where the module is, from src/. */
  file: string;
  /** The published stylesheet, in its cascade layer. */
  css: string;
  /** Local name to published name. */
  classes: Record<string, string>;
}

/** `icon("copy")` in a component's CSS stands for the drawing. */
const drawIcons = (text: string, file: string): string =>
  text.replace(/icon\("([\w-]+)"\)/g, (_, name: string) => {
    if (!(name in icons))
      throw new Error(`${file} asks for the icon ${name}, which does not exist`);
    return iconUrl(name as IconName);
  });

const iconRules = (): string =>
  (Object.keys(icons) as IconName[])
    .map((name) => `.fp-icon[data-icon="${name}"] {\n  --fp-icon-shape: ${iconUrl(name)};\n}`)
    .join("\n");

async function compile(file: string): Promise<Sheet> {
  const name = basename(file, ".module.css");
  const from = join(SRC, file);
  const classes: Record<string, string> = {};
  const collect: AcceptedPlugin = {
    postcssPlugin: "collect",
    OnceExit(root) {
      root.walkRules(":export", (rule) => {
        rule.walkDecls((d) => {
          classes[d.prop] = d.value;
        });
        rule.remove();
      });
    },
  };
  const { css } = await postcss([
    localByDefault({ mode: "local" }),
    scope({ generateScopedName: className }),
    collect,
  ]).process(drawIcons(readFileSync(from, "utf8"), file), { from });
  const all = name === "icon" ? `${css.trim()}\n${iconRules()}` : css.trim();
  const body = all.replace(/^(?=.)/gm, "  ");
  return { name, file, classes, css: `${LAYERS}\n\n@layer fp.components {\n${body}\n}\n` };
}

const modules = (): string[] => globSync("components/*/*.module.css", { cwd: SRC }).toSorted();

/** Every component's stylesheet, or those named. */
export const sheet = (only?: string[]): Promise<Sheet[]> =>
  Promise.all(
    modules()
      .filter((f) => !only || only.includes(basename(f, ".module.css")))
      .map(compile),
  );

/** The files that hold React components, from src/. */
export const reactFiles = (): string[] =>
  globSync("components/*/*.tsx", { cwd: SRC })
    .filter((f) => !f.endsWith(".examples.tsx"))
    .toSorted();

/** Types for the CSS Modules, beside src/ in .types/, which tsconfig lays over it. */
export function writeTypes(sheets: Sheet[]): void {
  for (const { file, classes } of sheets) {
    const target = join(ROOT, ".types", `${file}.d.ts`);
    const keys = Object.keys(classes).map((k) => `  readonly ${JSON.stringify(k)}: string;`);
    const text = `declare const classes: {\n${keys.join("\n")}\n};\nexport default classes;\n`;
    // Another build may be reading them.
    if (existsSync(target) && readFileSync(target, "utf8") === text) continue;
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) writeTypes(await sheet());
