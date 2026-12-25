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

| Size | Weight |
| ---- | -----: |
| 180  |   21 g |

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
      "ini",
    ]);
    expect(html.match(/<pre class="fp-code-body"/g)).toHaveLength(6);
  });

  test("a level moves every heading, and none past the last", () => {
    expect(react("# a\n\n## b\n\n###### c", { level: 4 })).toMatch(/<h3>a.*<h4>b.*<h6>c/s);
    expect(rehype("# a\n\n## b\n\n###### c", { level: 4 })).toMatch(/<h3>a.*<h4>b.*<h6>c/s);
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
