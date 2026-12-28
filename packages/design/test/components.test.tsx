/**
 * Holds every component to its contract: React gives the documented HTML, every class and value that exists is
 * described and shown, and the CSS takes its values from tokens. FP_ONLY=button,state checks only those.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { sheet } from "../scripts/css.ts";
import { tokensCss } from "../scripts/tokens.ts";
import { Gallery, GalleryItem, GallerySet } from "../src/components/gallery/gallery.tsx";
import { Item } from "../src/components/item/item.tsx";
import { State } from "../src/components/state/state.tsx";
import { themeInit, themeInitHash } from "../src/scripts/theme.ts";
import type { Contract, Example } from "../src/contract.ts";
import { named, outline } from "./html.ts";

const only = process.env.FP_ONLY?.split(",");
const contracts = import.meta.glob<{ default: Contract }>("../src/components/*/*.contract.ts");
const lists = import.meta.glob<{ default: Example[] }>("../src/components/*/*.examples.tsx");
const modules = import.meta.glob<Record<string, unknown>>([
  "../src/components/*/*.tsx",
  "!../src/components/*/*.examples.tsx",
]);

const nameOf = (path: string): string => path.split("/").at(-2) ?? "";
const names = Object.keys(contracts)
  .map(nameOf)
  .filter((n) => !only || only.includes(n))
  .toSorted();
const at = (name: string, file: string): string => `../src/components/${name}/${name}.${file}`;
const sheets = new Map((await sheet()).map((s) => [s.name, s]));
const tokens = new Set([...tokensCss().matchAll(/(--fp-[\w-]+):/g)].map((m) => m[1] ?? ""));
const UTILITIES = ["fp-visually-hidden"];
/** The properties a page may set, of every component. */
const PUBLIC = new Set(
  (await Promise.all(Object.values(contracts).map((load) => load()))).flatMap((c) =>
    Object.keys(c.default.properties ?? {}),
  ),
);
/** What a highlighter writes on a word of code. */
const SYNTAX =
  /^(?:color:var\(--fp-code-[\w-]+\)|font-weight:bold|font-style:italic|text-decoration:underline)$/;

describe.each(names)("%s", async (name) => {
  const contract = (await contracts[at(name, "contract.ts")]?.())?.default as Contract;
  const list = (await lists[at(name, "examples.tsx")]?.())?.default as Example[];
  const css = sheets.get(name);
  const seen = list.map((e) => outline(e.html).seen);
  const classes = new Set(seen.flatMap((s) => [...s.classes]));
  const attributes = new Set(seen.flatMap((s) => [...s.attributes]));

  test("has the name of its folder and a guide", () => {
    expect(contract.name).toBe(name);
    const guide = readFileSync(join(import.meta.dirname, at(name, "md")), "utf8");
    expect(guide).not.toMatch(/^# /m);
    expect(contract.summary).toMatch(/^[A-Z].*\.$/);
    expect(contract.summary.length).toBeLessThanOrEqual(100);
  });

  test.each(list.map((e) => [e.name, e] as const))("React gives the HTML of: %s", (_, example) => {
    const html = outline(example.html).text;
    expect(named(outline(renderToStaticMarkup(example.react)).text, html)).toBe(html);
  });

  test("describes every class it has, and has every class it describes", () => {
    const parts = Object.keys(css?.classes ?? {}).filter((c) => c !== "root");
    expect(parts.toSorted()).toEqual(Object.keys(contract.parts ?? {}).toSorted());
  });

  test("shows every class", () => {
    const missing = Object.values(css?.classes ?? {}).filter((c) => !classes.has(c));
    expect(missing).toEqual([]);
  });

  test("shows only classes that exist, and names the components it uses", () => {
    const allowed = new Set([
      ...UTILITIES,
      ...[name, ...(contract.uses ?? [])].flatMap((n) =>
        Object.values(sheets.get(n)?.classes ?? {}),
      ),
    ]);
    const own = [...classes].filter((c) => c.startsWith("fp-") && !allowed.has(c));
    // Examples may put other components inside. Those have to exist too.
    const all = new Set([...sheets.values()].flatMap((s) => Object.values(s.classes)));
    expect(own.filter((c) => !all.has(c))).toEqual([]);
  });

  // People and agents copy the examples, with everything that is in them.
  test("has no style in its examples but the properties of a contract", () => {
    const found = list.flatMap((e) =>
      [...e.html.matchAll(/\sstyle="([^"]*)"/g)]
        .flatMap(([, style = ""]) => style.split(";").map((d) => d.trim()))
        .filter((d) => d && !PUBLIC.has(d.split(":")[0]?.trim() ?? ""))
        .filter((d) => name !== "code" || !SYNTAX.test(d))
        .map((d) => `${e.name}: ${d}`),
    );
    const why = "Use a row, a stack or another component. The place it stands in goes in `frame`.";
    expect(found, why).toEqual([]);
    const source = (file: string) =>
      readFileSync(join(import.meta.dirname, at(name, file)), "utf8");
    // `style="` in `examples.tsx` is checked via `e.html` in the `list` pass.
    expect(source("examples.tsx"), why).not.toMatch(/\bstyle=\{/);
    expect(source("examples.astro"), why).not.toMatch(/\bstyle=/);
  });

  test("shows every value of every attribute", () => {
    const missing = Object.entries(contract.attributes ?? {}).flatMap(
      ([attribute, { values, default: fallback }]) => {
        if (values === "boolean" || values === "text")
          return [...attributes].some((a) => a === attribute || a.startsWith(`${attribute}=`))
            ? []
            : [attribute];
        return values
          .filter((v) => v !== fallback && !attributes.has(`${attribute}=${v}`))
          .map((v) => `${attribute}=${v}`);
      },
    );
    expect(missing).toEqual([]);
  });

  test("exports the React components it names", async () => {
    const module = await modules[at(name, "tsx")]?.();
    expect(Object.keys(module ?? {}).toSorted()).toEqual([...contract.react].toSorted());
  });

  /** Browsers drop such a selector without a word, and in `:is()` only that part of it. */
  test("has no :has() inside another", () => {
    const nested = [...(css?.css ?? "").matchAll(/:has\(/g)].flatMap(({ index }) => {
      let depth = 1;
      let end = index + 5;
      for (; depth && end < (css?.css.length ?? 0); end += 1)
        depth += { "(": 1, ")": -1 }[css?.css[end] ?? ""] ?? 0;
      const inside = css?.css.slice(index + 5, end) ?? "";
      return inside.includes(":has(") ? [`:has(${inside}`] : [];
    });
    expect(nested).toEqual([]);
  });

  test("takes its values from tokens", () => {
    // The drawings are data, and hold a color that never shows.
    const text = (css?.css ?? "")
      .replace(/url\("data:[^"]*"\)/g, "")
      .replace(/\/\*[\s\S]*?\*\//g, "");
    expect(text.match(/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch|oklab|lch|lab)a?\(/gi) ?? []).toEqual(
      [],
    );
    expect(text.match(/\b(?:box-shadow|text-shadow|filter):/g) ?? []).toEqual([]);
    // Safari before 26.2 drops the shorthand when it holds more than the line.
    expect(text.match(/text-decoration: \w+ .+;/g) ?? []).toEqual([]);
    const own = new Set([
      ...Object.keys(contract.properties ?? {}),
      ...[...sheets.values()].flatMap((s) =>
        [...s.css.matchAll(/(--fp-[\w-]+):/g)].map((m) => m[1] ?? ""),
      ),
    ]);
    const used = [...text.matchAll(/var\((--fp-[\w-]+)/g)].map((m) => m[1] ?? "");
    expect(used.filter((p) => !tokens.has(p) && !own.has(p))).toEqual([]);
  });
});

test("the guide to the theme picker has the script the package exports, and its CSP hash matches", () => {
  const bare = (code: string) => code.replaceAll(/\s/g, "").replaceAll(";}", "}");
  const guide = readFileSync(join(import.meta.dirname, at("theme", "md")), "utf8");
  expect(bare(guide)).toContain(bare(themeInit));
  const expected = `sha256-${createHash("sha256").update(themeInit).digest("base64")}`;
  expect(themeInitHash).toBe(expected);
});

test("facts in a list get an element each, and markup keeps its own", () => {
  const warned = vi.spyOn(console, "error").mockImplementation(() => {});
  const late = false;
  const html = renderToStaticMarkup(
    <Item name="A" meta={[<State state="done">Done</State>, "agents", late && "Too late", 0]} />,
  );
  expect(html).toContain(
    '<div class="fp-item-meta"><span class="fp-state" data-state="done">Done</span><span>agents</span><span>0</span></div>',
  );
  expect(renderToStaticMarkup(<Item name="A" meta={[late]} />)).not.toContain("fp-item-meta");
  // React asks for a key in a list, and nobody should have to give one here.
  expect(warned).not.toHaveBeenCalled();
  warned.mockRestore();
});

describe("the gallery finds the address of a picture", () => {
  const Photo = ({ alt }: { src: unknown; alt: string }) => <picture title={alt} />;
  const Model = ({ src }: { src: string }) => <canvas data-model={src} />;
  const Set = () => (
    <GallerySet name="Night">
      <GalleryItem name="Fog">Fog</GalleryItem>
    </GallerySet>
  );
  const draw = (item: React.ReactNode, more = {}) => {
    const html = renderToStaticMarkup(
      <Gallery aria-label="Pictures">
        <GalleryItem name="Fog" {...more}>
          {item}
        </GalleryItem>
      </Gallery>,
    );
    return [/fp-gallery-thumb.*?<img src="([^"]*)"/, /<a [^>]*href="([^"]*)"/].map(
      (found) => found.exec(html)?.[1],
    );
  };

  test.each([
    ["an img", <img src="/fog.webp" alt="" />, ["/fog.webp", "/fog.webp"]],
    [
      "a picture",
      <picture>
        <source srcSet="/fog.avif" />
        <img src="/fog.webp" alt="" />
      </picture>,
      ["/fog.webp", "/fog.webp"],
    ],
    ["the Image of a framework", <Photo src="/fog.webp" alt="" />, ["/fog.webp", "/fog.webp"]],
    [
      "an imported file",
      <Photo src={{ src: "/_next/fog.webp", width: 9 }} alt="" />,
      ["/_next/fog.webp", "/_next/fog.webp"],
    ],
    ["a video", <video src="/fog.mp4" poster="/fog.webp" />, ["/fog.webp", undefined]],
    [
      "a video without a still",
      <video src="/fog.mp4">
        <track src="/fog.vtt" />
      </video>,
      [undefined, undefined],
    ],
    ["a 3D view", <Model src="/fog.stl" />, [undefined, undefined]],
    ["a page in the page", <iframe src="/map" title="Map" />, [undefined, undefined]],
  ])("in %s", (_, item, addresses) => {
    expect(draw(item)).toEqual(addresses);
  });

  test("unless the page gives it", () => {
    const fog = <img src="/fog.webp" alt="" />;
    expect(draw(fog, { thumb: "/small.webp", full: "/large.webp" })).toEqual([
      "/small.webp",
      "/large.webp",
    ]);
    expect(draw(fog, { full: false })).toEqual(["/fog.webp", undefined]);
  });

  test("and says so when it can't see a set", () => {
    const wrapped = () =>
      renderToStaticMarkup(
        <Gallery aria-label="Pictures">
          <Set />
        </Gallery>,
      );
    expect(wrapped).toThrow(`Gallery can't see the GallerySet "Night"`);
    // As in an .astro file, which draws each component by itself.
    expect(() => renderToStaticMarkup(<Set />)).toThrow("GallerySet has to be inside a Gallery");
    const alone = <GalleryItem name="Fog">Fog</GalleryItem>;
    expect(() => renderToStaticMarkup(alone)).toThrow("use the Gallery for Astro");
  });
});
