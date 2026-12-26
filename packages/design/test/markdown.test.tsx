import { renderToStaticMarkup } from "react-dom/server";
import Markdown, { type Components } from "react-markdown";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { describe, expect, test } from "vitest";
import { highlight } from "../src/components/code/highlight.examples.ts";
import { markdownComponents, type MarkdownOptions } from "../src/markdown.tsx";
import { rehypeFireproof } from "../src/rehype.ts";
import { outline } from "./html.ts";

const react = (text: string, options?: MarkdownOptions): string =>
  renderToStaticMarkup(
    <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents(options)}>
      {text}
    </Markdown>,
    // React writes the value of a bare `data-` attribute.
  ).replaceAll(/(data-footnote[\w-]*)="true"/g, '$1=""');
const rehype = (text: string, options?: Omit<MarkdownOptions, "link">): string =>
  String(
    unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeFireproof, options)
      .use(rehypeStringify)
      .processSync(text),
  );

const TEXT = `# Bag comb

It holds 6 bags. See [the parts](/parts/) and [the printer](https://example.com/printer).

## Print it

\`\`\`sh
$ pnpm add @fireproofed/design
\`\`\`

\`\`\`sh
pnpm install
pnpm build
\`\`\`

\`\`\`ts title="src/slot.ts"
const slot = 4; // the thickest bag
\`\`\`

\`\`\`ts
const slots = 6;
\`\`\`

\`\`\`text
no colors here
\`\`\`

    nor here

### Sizes

| Size | Fits | Weight |
| ---- | :--: | -----: |
| 180  | yes  |   21 g |
| Set [the height](/height) first | no | 3 g |
| [240](/240) | no | 30 g |

\`\`\`JSON
{ "size": 180 }
\`\`\`

\`\`\`ts{1,3}
const size = 180;
\`\`\`

\`\`\`sh title="deploy.sh"
rsync -a dist/ web:/srv
\`\`\`

- one
- two
  \`\`\`ini
  layer = 0.2
  \`\`\`

- [x] done

It fits.[^1]

[^1]: With 0.4 mm to spare.
`;

describe("Markdown", () => {
  test("React and the rehype plugin give the same HTML", () => {
    for (const options of [
      {},
      { highlight, level: 3 as const },
      {
        words: {
          failed: "Det gik ikke",
          copy: "Kopiér",
          copied: "Kopieret",
          code: "Kode",
          table: "Tabel",
          external: "andet websted",
        },
      },
    ])
      expect(outline(react(TEXT, options)).text).toBe(outline(rehype(TEXT, options)).text);
  });

  test("a line for a shell is a command, and other code has a head when it has a name or a language", () => {
    const html = react(TEXT);
    expect(html.match(/fp-command-text/g)).toHaveLength(1);
    expect([...html.matchAll(/fp-code-name">([^<]+)/g)].map((m) => m[1])).toEqual([
      "sh",
      "src/slot.ts",
      "ts",
      "JSON",
      "ts",
      "deploy.sh",
      "ini",
    ]);
    expect(html.match(/<pre class="fp-code-body"/g)).toHaveLength(9);
    expect(html).toContain('aria-label="Copy pnpm add @fireproofed/design"');
  });

  test("a language is known in capitals and with the lines to mark after it", () => {
    const colors = (text: string): number =>
      react(text, { highlight }).match(/<span style="color/g)?.length ?? 0;
    expect(colors('```JSON\n{ "size": 180 }\n```')).toBeGreaterThan(2);
    expect(colors("```ts{1,3}\nconst size = 180;\n```")).toBeGreaterThan(2);
  });

  test("a table takes a link for the name of the row only when it stands alone", () => {
    expect(react(TEXT)).toContain(
      '<td><span>Set <a href="/height">the height</a> first</span></td>',
    );
    expect(react(TEXT)).toContain('<td><a href="/240">240</a></td>');
  });

  test("line breaks around a link are no words, and a cell keeps its style", () => {
    const cell = (children: unknown[], properties = {}) => ({
      type: "element",
      tagName: "td",
      properties,
      children,
    });
    const link = { type: "element", tagName: "a", properties: { href: "/240" }, children: [] };
    const space = { type: "text", value: "\n" };
    const alone = cell([space, link, space], { align: "center", style: "width:33%" });
    rehypeFireproof()({ type: "root", children: [alone] } as never);
    expect(alone.children).toEqual([space, link, space]);
    expect(alone.properties).toEqual({ style: "width:33%;text-align:center" });
    const { td: Td } = markdownComponents();
    const drawn = renderToStaticMarkup(
      <Td>
        {"\n"}
        <a href="/240">240</a>
        {"\n"}
      </Td>,
    );
    expect(drawn).not.toContain("<span>");
  });

  test("a mark in the text stays a mark, and a link keeps what it says about the other site", () => {
    const { a: A, pre: Pre } = markdownComponents();
    expect(renderToStaticMarkup(<A id="install" />)).toBe('<a id="install"></a>');
    expect(renderToStaticMarkup(<A href="https://example.com" rel="nofollow" />)).toContain(
      'rel="external nofollow"',
    );
    const link = {
      type: "element",
      tagName: "a",
      properties: { href: "https://example.com", rel: ["nofollow"] },
      children: [],
    };
    rehypeFireproof()({ type: "root", children: [link] });
    expect(link.properties.rel).toEqual(["external", "nofollow"]);
    // What Astro gives a component as its content can't be read, so it has to come out as it is.
    const Content = () => <code>const a = 1;</code>;
    expect(
      renderToStaticMarkup(
        <Pre>
          <Content />
        </Pre>,
      ),
    ).toBe("<pre><code>const a = 1;</code></pre>");
  });

  test("a level moves every heading, and none past the last", () => {
    expect(react("# a\n\n## b\n\n###### c", { level: 4 })).toMatch(/<h3>a.*<h4>b.*<h6>c/s);
    expect(rehype("# a\n\n## b\n\n###### c", { level: 4 })).toMatch(/<h3>a.*<h4>b.*<h6>c/s);
  });

  test("a page gives links and pictures other addresses", () => {
    const seen: string[][] = [];
    const urlTransform = (url: string, key: string): string | undefined => {
      seen.push([key, url]);
      if (url.startsWith("wiki:")) return `https://example.com/${url.slice(5)}`;
      return url === "secret.md" ? undefined : url.replace(/\.md$/, "/");
    };
    const text = "[a](size.md) [b](wiki:pla) [c](secret.md) ![d](part.svg) [e]\n\n[e]: size.md#mm";
    const html = String(
      unified()
        .use(remarkParse)
        .use(remarkRehype)
        .use(rehypeFireproof, { urlTransform })
        .use(rehypeStringify)
        .processSync(text),
    );
    expect(seen).toEqual([
      ["href", "size.md"],
      ["href", "wiki:pla"],
      ["href", "secret.md"],
      ["src", "part.svg"],
      ["href", "size.md#mm"],
    ]);
    expect(html).toContain('<a href="size/">a</a>');
    // What it becomes says whether it leaves the site.
    expect(html).toMatch(/<a href="https:\/\/example.com\/pla" class="fp-link" rel="external">b/);
    expect(html).toContain("<a>c</a>");
    expect(html).toContain('<img src="part.svg" alt="d">');
  });

  test("the plugin keeps the colors that another one gave", () => {
    const tree = {
      type: "root",
      children: [
        {
          type: "element",
          tagName: "pre",
          properties: { className: ["astro-code"], style: "color:red", dataLanguage: "ts" },
          children: [
            {
              type: "element",
              tagName: "code",
              properties: {},
              children: [
                {
                  type: "element",
                  tagName: "span",
                  properties: { className: ["line"] },
                  children: [{ type: "text", value: "const a = 1;" }],
                },
              ],
            },
          ],
        },
      ],
    };
    rehypeFireproof()(tree);
    const html = String(
      unified()
        .use(rehypeStringify)
        .stringify(tree as never),
    );
    expect(html).toContain('<span class="fp-code-name">ts</span>');
    expect(html).toContain('<span class="line">const a = 1;</span>');
    expect(html).not.toContain("astro-code");
  });

  test("react-markdown takes them as they are", () => {
    const components: Components = markdownComponents();
    expect(components.pre).toBeTypeOf("function");
  });
});
