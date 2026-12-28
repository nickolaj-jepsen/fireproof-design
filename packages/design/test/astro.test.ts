/**
 * Holds the Astro components to the same HTML as the React ones, and to what keeps them fast: each is drawn in one go,
 * brings only its own stylesheet and script, and leaves nothing behind that the page did not ask for.
 */
import { globSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, join } from "node:path";
import { renderToString } from "@astrojs/runtime";
import { type DefaultTreeAdapterTypes, parseFragment, serialize } from "parse5";
import { type ComponentType, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";
import type { Contract, Example } from "../src/contract.ts";
import { childless, given, inside, markup, others } from "./given.ts";
import { named, outline } from "./html.ts";

type Element = DefaultTreeAdapterTypes.Element;
/** The compiler that comes with the plugin, which is the one a site has. */
const { transform } = createRequire(import.meta.resolve("@astrojs/vite-plugin-astro"))(
  "@astrojs/compiler-rs",
) as { transform: (code: string, options: object) => Promise<{ scripts: unknown[] }> };
const only = process.env.FP_ONLY?.split(",");
const SRC = join(import.meta.dirname, "../src/components");
const contracts = import.meta.glob<{ default: Contract }>("../src/components/*/*.contract.ts");
const lists = import.meta.glob<{ default: Example[] }>("../src/components/*/*.examples.tsx");
const pages = import.meta.glob<{ default: never }>("../src/components/*/*.examples.astro");

const components = import.meta.glob<{ default: never }>("../src/components/*/[A-Z]*.astro");
const react = import.meta.glob<Record<string, ComponentType<Record<string, unknown>>>>([
  "../src/components/*/*.tsx",
  "!../src/components/*/*.examples.tsx",
]);

const nameOf = (path: string): string => path.split("/").at(-2) ?? "";
const names = Object.keys(contracts)
  .map(nameOf)
  .filter((n) => !only || only.includes(n))
  .toSorted();
const at = (name: string, file: string): string => `../src/components/${name}/${name}.${file}`;

const draw = (
  component: never,
  options?: { props?: Record<string, unknown>; slots?: Record<string, string> },
): Promise<string> => renderToString(component, { partial: true, ...options });

/** What a page may add to any component. The names are HTML's, and React's where they are other ones. */
const added: Record<string, Record<string, unknown>> = {
  nothing: {},
  "a class": { class: "mine" },
  "a style": { style: { color: "red", "--mine": "1" } },
  "attributes of its own": { "data-mine": "1", "aria-describedby": "note", hidden: true },
  "another role": { role: "none" },
  "another name for a screen reader": { "aria-label": "Other" },
  "a name from elsewhere": { "aria-labelledby": "other" },
  "another place in the tab order": { tabindex: -1 },
  "another type": { type: "submit" },
  "another address": { href: "/other" },
  "a heading further down": { level: 4 },
};
const REACT: Record<string, string> = { class: "className", tabindex: "tabIndex" };
const forReact = (props: Record<string, unknown>): Record<string, unknown> =>
  Object.fromEntries(Object.entries(props).map(([k, v]) => [REACT[k] ?? k, v]));

describe.skipIf(only)("what the parity with React does not show", () => {
  /** Draws a component by its path, such as `item/Item`. */
  const of = async (
    path: string,
    props?: Record<string, unknown>,
    slots?: Record<string, string>,
  ): Promise<string> => {
    const component = (await components[`../src/components/${path}.astro`]?.())?.default as never;
    return draw(component, { ...(props && { props }), ...(slots && { slots }) });
  };

  test("text in a prop is text, and what is in a slot is markup", async () => {
    const html = await of(
      "item/Item",
      { name: "a <b>", text: "1 < 2 & <i>" },
      { meta: "<i>x</i>" },
    );
    expect(html).toContain("a &lt;b&gt;");
    expect(html).toContain("1 &lt; 2 &amp; &lt;i&gt;</p>");
    expect(html).toContain('<div class="fp-item-meta"><i>x</i></div>');
  });

  // An empty slot comes from a condition, or from a component of the page that passes its own slot on.
  test.each([
    ["item/Item", "name"],
    ["item/Item", "text"],
    ["field/Field", "label"],
    ["field/Field", "hint"],
    ["changelog/Release", "version"],
    ["changelog/Release", "note"],
    ["section/Section", "title"],
    ["list/ListRow", "name"],
    ["list/ListRow", "text"],
    ["list/ListRow", "end"],
    ["footnotes/Footnotes", "title"],
    ["copy/CopyButton", "done"],
  ])("%s has the slot %s, or else the prop", async (path, name) => {
    const props = { ...given[path.split("/")[1] ?? ""], [name]: "from the prop" };
    const full = await of(path, props, { [name]: "<b>from the slot</b>" });
    expect(full).toContain("<b>from the slot</b>");
    expect(full).not.toContain("from the prop");
    expect(await of(path, props, { [name]: "\n  " })).toContain("from the prop");
  });

  test("a part of its own is there when the slot for another one is empty", async () => {
    expect(await of("copy/CopyButton", { value: "a" }, { default: "" })).toContain(">Copy</span>");
    expect(await of("command/Command", { command: "ls" }, { copy: "" })).toContain(
      'class="fp-copy"',
    );
    // MDX passes an empty one when there are 2 others.
    const plate = { src: "/a.webp", alt: "A", width: 1, height: 1 };
    expect(await of("plate/Plate", plate, { default: "", caption: "A" })).toContain("<img");
  });

  test("a condition that is false leaves nothing on the page", async () => {
    for (const nothing of [false, null, undefined, ""]) {
      const html = await of("item/Item", { name: "Bag comb", text: nothing });
      expect(outline(html).text).toBe(outline(await of("item/Item", { name: "Bag comb" })).text);
    }
    expect(await of("section/Section", { title: "Files", count: 0 })).toContain(">0</span>");
    const props = { id: "size", label: "Size", error: false, hint: "In mm" };
    expect(await of("field/FieldSet", props)).toContain('aria-describedby="size-hint"');
  });

  test("the cells of a row stand in the same order, whatever order they are given in", async () => {
    const slots = {
      actions: "<button>Go</button>",
      end: "<b>4</b>",
      default: "<i>On</i>",
      text: "A",
    };
    const html = await of("list/ListRow", { name: "Bag comb" }, slots);
    expect(html.replaceAll(/<!--.*?-->|\s+(?=<)/g, "")).toContain(
      '<span class="fp-list-text">A</span><i>On</i><span class="fp-list-end"><b>4</b></span><button>Go</button></li>',
    );
  });

  test("what is missing or in the wrong place stops the build", async () => {
    const stops = async (drawn: Promise<string>, why: string) => expect(drawn).rejects.toThrow(why);
    await stops(of("item/Item"), 'Item needs a name, as the prop or in the slot "name"');
    await stops(of("item/Item", { name: "A", text: {} }), 'Markup goes in the slot "text"');
    await stops(of("item/Item", { name: "A", meta: [{}] }), 'Markup goes in the slot "meta"');
    await stops(
      of("grid/GridTile", { name: "A" }),
      'GridTile needs something in the slot "picture"',
    );
    await stops(of("table/Table", { caption: "Sizes" }), "Table needs an id");
    await stops(of("progress/Progress", { label: "Upload" }), "Progress needs an id");
    await stops(
      of("tabs/Tab", { id: "nix" }),
      'Tab needs a label, as the prop or in the slot "label"',
    );
  });

  test("dialog renders actions slot only when non-empty", async () => {
    const withActions = await of(
      "dialog/Dialog",
      { id: "d", title: "T" },
      { actions: "<button>Ok</button>" },
    );
    expect(withActions).toContain('class="fp-dialog-actions"');
    const emptyActions = await of("dialog/Dialog", { id: "d", title: "T" }, { actions: "  " });
    expect(emptyActions).not.toContain("fp-dialog-actions");
  });

  test("the gallery finds the address of a picture in what is inside", async () => {
    const item = async (picture: string, more = {}) => {
      const html = await of("gallery/GalleryItem", { name: "Fog", ...more }, { default: picture });
      return [/fp-gallery-thumb.*?<img src="([^"]*)"/s, /<a [^>]*href="([^"]*)"/].map(
        (found) => found.exec(html)?.[1],
      );
    };
    const both = (address: string) => [address, address];
    expect(await item('<img src="/fog.webp" alt="">')).toEqual(both("/fog.webp"));
    expect(
      await item("<picture><source srcset=/a.avif><img alt='a > b' src=/fog.webp></picture>"),
    ).toEqual(both("/fog.webp"));
    // Such as from the dev server of Astro, and from Markdown.
    for (const and of ["&#38;", "&#038;", "&#x26;", "&amp;", "&"])
      expect(await item(`<img data-src="/no" src="/_image?href=a${and}w=9" alt="">`)).toEqual(
        both("/_image?href=a&amp;w=9"),
      );
    expect(await item('<video src="/a.mp4" poster="/fog.webp"><img src="/no"></video>')).toEqual([
      "/fog.webp",
      undefined,
    ]);
    expect(await item("<canvas></canvas>")).toEqual([undefined, undefined]);
    const own = { thumb: "/small.webp", full: "/large.webp" };
    expect(await item('<img src="/fog.webp">', own)).toEqual(["/small.webp", "/large.webp"]);
    expect(await item('<img src="/fog.webp">', { full: false })).toEqual(["/fog.webp", undefined]);
    await expect(of("gallery/GalleryItem", { name: "Fog" })).rejects.toThrow('slot "default"');
    const caption = { default: "<canvas></canvas>", caption: "<em>Shown</em>" };
    expect(await of("gallery/GalleryItem", { name: "Fog" }, caption)).toContain("<em>Shown</em>");
  });

  test("every gallery has names of its own for its radios, and the names of its sets are text", async () => {
    const item = await of("gallery/GalleryItem", { name: "Fog" }, { default: '<img src="/a">' });
    const sets = await Promise.all(
      ['<b> & "c"', "Night"].map((name) => of("gallery/GallerySet", { name }, { default: item })),
    );
    const html = await of("gallery/Gallery", { "aria-label": "A" }, { default: sets.join("") });
    expect(html).toContain('value="<b> &amp; &quot;c&quot;"');
    expect(html).not.toContain("<!--");
    expect(html.match(/ checked/g)?.length).toBe(3);
    const one = await of("gallery/Gallery", { "aria-label": "A" }, { default: item + item });
    expect(one.match(/ checked/g)?.length).toBe(1);
    expect(new Set(one.match(/ name="[^"]*"/g)).size).toBe(1);
  });

  test("menu generates unique ids when label is given without id", async () => {
    const a = await of("menu/Menu", { label: "Actions" });
    const b = await of("menu/Menu", { label: "More" });
    const idA = /id="(fp-menu-[^"]+)"/.exec(a)?.[1];
    const idB = /id="(fp-menu-[^"]+)"/.exec(b)?.[1];
    expect(idA).toBeTruthy();
    expect(idB).toBeTruthy();
    expect(idA).not.toBe(idB);
  });

  test("a popover opens from the button it draws, which has the name of the panel when its words are in it", async () => {
    const button = async (label: string, name: string) => {
      const html = await of("popover/Popover", { label, "aria-label": name });
      const [, id = "", rest = ""] =
        /<button[^>]* popovertarget="([^"]+)"([^>]*)>/.exec(html) ?? [];
      expect(id).toMatch(/^fp-popover-/);
      expect(html).toContain(`id="${id}"`);
      return { id, name: /aria-label="([^"]*)"/.exec(rest)?.[1] };
    };
    const fog = await button("Sizes", "Sizes of Fog");
    const roofs = await button("Sizes", "Sizes of Roofs");
    expect([fog.name, roofs.name]).toEqual(["Sizes of Fog", "Sizes of Roofs"]);
    expect(fog.id).not.toBe(roofs.id);
    expect((await button("Installieren", "Ember installieren")).name).toBe("Ember installieren");
    expect((await button("How", "Install Ember")).name).toBeUndefined();
  });

  test("a pager draws nothing without a page to go to", async () => {
    for (const none of [undefined, null, false])
      expect(
        (await of("pager/Pager", { "aria-label": "Parts", prev: none, next: none })).trim(),
      ).toBe("");
  });

  test("the ids of the words around a control follow from its id, or else from its name", async () => {
    const words = { label: "Size", hint: "In mm", error: "Too large" };
    const wide = await of("input/Input", { ...words, id: "wide", name: "size" });
    expect(wide).toContain('for="wide"');
    expect(wide).toContain('aria-describedby="wide-error wide-hint"');
    expect(await of("select/Select", { ...words, name: "size" })).toContain('for="size"');
    for (const path of [
      "input/Input",
      "input/Textarea",
      "select/Select",
      "slider/Slider",
      "color/ColorInput",
    ])
      await expect(of(path, words)).rejects.toThrow("needs an id or a name with its label");
    await expect(of("input/Input", { id: "size", hint: "In mm" })).rejects.toThrow("needs a label");
  });

  test("a control says it has a hint when that is in a slot, and not when the slot is empty", async () => {
    for (const path of [
      "input/Input",
      "input/Textarea",
      "select/Select",
      "slider/Slider",
      "color/ColorInput",
    ]) {
      const props = { name: "size", label: "Size" };
      const html = await of(path, props, { hint: "<b>In mm</b>", error: " " });
      expect(html).toContain('aria-describedby="size-hint"');
      expect(html).toContain('id="size-hint"><b>In mm</b></p>');
      expect(html).not.toContain("aria-invalid");
      expect(html).not.toContain("fp-field-error");
    }
    const props = { name: "size", label: "Size", options: ["2K"] };
    for (const path of ["segmented/Segmented", "radio/RadioGroup"])
      expect(await of(path, props, { error: "<b>Choose one</b>" })).toContain(
        'aria-describedby="size-error"',
      );
  });

  test("a control without a label stands alone, also when a slot for one is empty", async () => {
    const props = { name: "size", "aria-label": "Size", options: ["2K"] };
    for (const path of [
      "input/Input",
      "input/Textarea",
      "select/Select",
      "slider/Slider",
      "color/ColorInput",
    ].concat(["segmented/Segmented", "radio/RadioGroup"])) {
      const bare = await of(path, props);
      expect(bare).not.toContain("fp-field");
      expect(await of(path, props, { label: " " })).toBe(bare);
      await expect(of(path, props, { hint: "<b>In mm</b>" })).rejects.toThrow("needs a label");
    }
    expect(await of("segmented/Segmented", props)).toContain('role="radiogroup"');
  });

  test("a set of controls needs an id only for a hint or an error", async () => {
    expect(await of("field/FieldSet", { label: "Show" })).not.toContain("aria-describedby");
    const why = "FieldSet needs an id or a name with its hint or error";
    await expect(of("field/FieldSet", { label: "Show", error: "None" })).rejects.toThrow(why);
    await expect(of("field/FieldSet", {}, { label: " " })).rejects.toThrow("needs a label");
  });

  test("the value of a slider names the slider, and is not there without words", async () => {
    const props = { name: "grain", "aria-label": "Grain" };
    const html = await of("slider/Slider", { ...props, unit: "%" });
    expect(html).toContain('id="grain"');
    expect(html).toContain('for="grain"');
    await expect(of("slider/Slider", { unit: "%" })).rejects.toThrow("an id or a name");
    expect(await of("slider/Slider", props, { output: " " })).not.toContain("<output");
    expect(await of("slider/Slider", { ...props, output: "" })).toContain("<output");
    expect(await of("slider/Slider", { ...props, output: false })).not.toContain("<output");
  });

  test("the swatch of a color input shows the code, and can't change one that is only read", async () => {
    const swatch = async (props: Record<string, unknown>, slots?: Record<string, string>) =>
      /<input type="color"[^>]*>/.exec(
        await of("color/ColorInput", { name: "a", ...props }, slots),
      )?.[0];
    expect(await swatch({ label: "Ink", value: " abc" })).toContain('value="#AABBCC"');
    expect(await swatch({ label: "Ink", value: "#abcd" })).not.toContain("value=");
    expect(await swatch({ label: "Ink" })).not.toContain("disabled");
    expect(await swatch({ label: "Ink", readonly: true })).toContain("disabled");
    expect(await swatch({}, { label: "<b>Ink</b>" })).toContain('aria-label="Pick a color"');
  });

  test("a table is named by its caption, or else by the label", async () => {
    const props = { id: "sizes", "aria-label": "Sizes" };
    const html = await of("table/Table", props, { caption: "<b>All sizes</b>" });
    expect(html).toContain('aria-labelledby="sizes-caption"');
    expect(html).toContain('<caption id="sizes-caption"><b>All sizes</b></caption>');
    expect(await of("table/Table", props, { caption: " " })).not.toMatch(/caption|labelledby/);
    const none = of("table/Table", { id: "sizes" }, { caption: " " });
    await expect(none).rejects.toThrow("Table needs a caption");
  });

  test("a tab may be called default", async () => {
    const tabs = [{ id: "default", label: "Default" }];
    const html = await of("tabs/Tabs", { "aria-label": "Rows", tabs }, { default: "40px" });
    expect(html.split("40px").length).toBe(2);
  });

  test("a textarea keeps what a form sent, and takes a number", async () => {
    expect(await of("input/Textarea", { value: "\r\nfoo" })).toContain(">\n\r\nfoo</textarea>");
    expect(await of("input/Textarea", { value: 2024 })).toContain(">2024</textarea>");
  });

  test("no space gets into what is copied, whatever compressHTML is", async () => {
    expect(await of("command/Command", { command: "ls -a <b>" })).toContain(
      'data-fp-copy-source="">ls <span class="fp-command-word">-a</span> &lt;b&gt;</code>',
    );
  });

  test("a heading may have the name of something every object has", async () => {
    const headings = [{ depth: 2, slug: "constructor", text: "Constructor" }];
    expect(await of("contents/Contents", { headings })).toContain(">Constructor</a>");
  });

  test("the space of a formatter does not get into a link or a field", async () => {
    const slots = { default: "\n  Words\n" };
    expect(await of("link/Link", { href: "/" }, slots)).toContain(">Words</a>");
    expect(await of("input/Textarea", {}, slots)).toContain(">Words</textarea>");
    const kept = await of("input/Textarea", { value: "\n <a>\n" }, { default: "" });
    expect(kept).toContain(">\n\n &lt;a&gt;\n</textarea>");
  });

  test("a style leaves out what is not set, beside a property of the component", async () => {
    const style = { color: undefined, "--mine": undefined, top: false, margin: 0 };
    expect(await of("icon/Icon", { name: "close", size: "2rem", style })).toContain(
      'style="--fp-icon:2rem;margin:0;"',
    );
  });

  test.each([
    "checkbox/Checkbox",
    "radio/Radio",
    "switch/Switch",
    "select/Select",
    "slider/Slider",
    "color/ColorInput",
  ])("%s has the mark of a scoped style where its class is", async (path) => {
    const html = await of(path, { id: "a", class: "mine", "data-astro-cid-x": "true" });
    const [outer] = parseFragment(html).childNodes as Element[];
    expect(outer?.attrs.map((a) => a.name)).toEqual(
      expect.arrayContaining(["class", "data-astro-cid-x"]),
    );
  });
});

describe.each(names)("%s", async (name) => {
  const contract = (await contracts[at(name, "contract.ts")]?.())?.default as Contract;
  const list = (await lists[at(name, "examples.tsx")]?.())?.default as Example[];
  const files = globSync(`${name}/[A-Z]*.astro`, { cwd: SRC }).toSorted();
  const page = await pages[at(name, "examples.astro")]?.();
  const drawn = new Map(
    parseFragment(page ? await draw(page.default) : "")
      .childNodes.filter((node) => node.nodeName === "fp-example")
      .map((node) => [(node as Element).attrs[0]?.value, serialize(node as Element)]),
  );

  test("has an Astro component for each React one", () => {
    const parts = contract.react.filter((c) => /^[A-Z]/.test(c)).concat(contract.astro ?? []);
    expect(files.map((f) => basename(f, ".astro"))).toEqual(parts.toSorted());
  });

  test("has an Astro version of each example", () => {
    expect([...drawn.keys()]).toEqual(list.map((e) => e.name));
  });

  test.each(list.map((e) => [e.name, e] as const))("Astro gives the HTML of: %s", (_, example) => {
    const html = outline(example.html).text;
    expect(named(outline(drawn.get(example.name) ?? "").text, html)).toBe(html);
  });

  test.each(files)("%s is quick to draw and brings only what it needs", (file) => {
    const text = readFileSync(join(SRC, file), "utf8");
    const [, code = "", markup = ""] = text.split(/^---$/m);
    // A class map and `class:list` are work for each one drawn. The names are public and never change.
    expect(text).not.toMatch(/class:list|styles from/);
    // The stylesheets are shared with React and plain HTML. A script has to come from there too.
    expect(markup).not.toMatch(/<style\b/);
    // Astro draws `<Tag>` as it would a component of another framework, which takes many times longer.
    for (const [, tag] of code.matchAll(/^const ([A-Z]\w*) = (?!`h\$\{)/gm))
      expect(markup).not.toMatch(new RegExp(`<${tag}\\b`));
    // An attribute before a spread wins over it, so the page could not change it.
    for (const [, before = ""] of markup.matchAll(/<[a-z]\w*\s([^<>]*?)\{\.\.\./g))
      expect(before.trim()).toBe("");
  });

  const scripted = files.filter((f) => readFileSync(join(SRC, f), "utf8").includes("<script>"));
  test.each(scripted)("%s keeps its script when Astro compiles it", async (file) => {
    // It comes out empty, without a word, in some places: in markup that a variable holds, or a list.
    const { scripts } = await transform(readFileSync(join(SRC, file), "utf8"), { filename: file });
    for (const { code } of scripts as { code?: string }[]) expect(code).toContain("run({");
    expect(scripts.length).toBe(1);
  });

  describe.each(files.map((f) => basename(f, ".astro")))("%s", async (part) => {
    const component = (await components[`../src/components/${name}/${part}.astro`]?.())
      ?.default as never;
    // One that only Astro has draws the same as the first one, and brings more with it.
    const twin = contract.astro?.includes(part) ? contract.react[0] : part;
    const Twin = (await react[at(name, "tsx")]?.())?.[twin ?? ""] as ComponentType;
    const place = inside[part] ?? ((it) => it);
    const children = childless.has(part) ? undefined : "Words";
    const slots: Record<string, string> = children ? { default: children } : {};
    const parts: Record<string, unknown> = {};
    for (const [slot, { astro, react }] of Object.entries(markup[part] ?? {})) {
      slots[slot] = astro;
      parts[slot] = react;
    }

    // React's hands what the control needs to a function, so it is not the same component. `Input` shows what it draws.
    const alike = part === "Field" ? {} : added;
    test.each(Object.entries(alike))("does the same as in React with %s", async (_, more) => {
      const props = { ...given[part], ...more };
      const twin = outline(
        renderToStaticMarkup(
          place(createElement(Twin, { ...forReact(props), ...parts }, children)),
        ),
      ).text;
      const errors: string[] = [];
      const html = await draw(component, { props: { ...props, slot: "there" }, slots });
      parseFragment(html, { onParseError: (e) => errors.push(e.code) });
      expect(outline(html).text).toBe(named(twin, outline(html).text));
      expect(errors).toEqual([]);
    });

    test.each(others[part] ?? [])("does the same as in React with %j", async (more) => {
      const props = { ...given[part], ...more };
      const twin = renderToStaticMarkup(
        place(createElement(Twin, { ...forReact(props), ...parts }, children)),
      );
      const html = await draw(component, { props, slots });
      expect(outline(html).text).toBe(named(outline(twin).text, outline(html).text));
    });

    test("leaves out a part when its slot turns out to be empty", async () => {
      const text = readFileSync(join(SRC, name, `${part}.astro`), "utf8");
      const found = text.matchAll(
        /<slot name="([\w-]+)"|\b(?:part|Slots?)\((?:Astro\.)?slots, "([\w-]+)"/g,
      );
      const props = given[part] ?? {};
      const without = await draw(component, { props, slots });
      for (const [, one, other] of found) {
        const empty = await draw(component, {
          props,
          slots: { ...slots, [one ?? other ?? ""]: " " },
        });
        // A slot in place of a prop shows nothing. Everything around it is still the same.
        expect(outline(empty).text.split("\n").length).toBeLessThanOrEqual(
          outline(without).text.split("\n").length,
        );
      }
    });
  });
});
