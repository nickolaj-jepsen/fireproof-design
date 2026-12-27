/**
 * What an agent, or anyone in an editor, reads from node_modules: a short index, and a page for each
 * component. All of it comes from the contracts and guides, so it can't say something else than the docs.
 */
import type { Contract, Example, Group } from "../src/contract.ts";

export interface Component extends Contract {
  classes: Record<string, string>;
  examples: (Omit<Example, "react"> & { astro: string; react: string })[];
  guide: string;
}

const GROUPS: Record<Group, string> = {
  page: "Page",
  content: "Content",
  controls: "Controls",
  feedback: "Feedback",
};

const table = (head: string[], rows: string[][]): string =>
  [head, head.map(() => "---"), ...rows]
    .map((r) => `| ${r.map((c) => c.replaceAll("|", "\\|")).join(" | ")} |`)
    .join("\n");

const link = (name: string): string => `[${name}](${name}.md)`;

/** One component: the guide, then what is public, then every example in HTML, Astro and React. */
export function componentMd(c: Component): string {
  const attributes = Object.entries(c.attributes ?? {}).map(([name, a]) => [
    `\`${name}\``,
    `\`${a.prop ?? name}\``,
    typeof a.values === "string" ? a.values : a.values.map((v) => `\`${v}\``).join(", "),
    a.default ? `\`${a.default}\`` : "",
    a.about,
  ]);
  const needed = (c.scripts ?? []).filter((name) => name !== "marks");
  const parts = Object.entries(c.parts ?? {}).map(([p, about]) => [`\`fp-${c.name}-${p}\``, about]);
  const properties = Object.entries(c.properties ?? {}).map(([name, p]) => [
    `\`${name}\``,
    p.prop ? `\`${p.prop}\`` : "",
    p.about,
  ]);
  return [
    `# ${c.title}`,
    c.summary,
    c.guide.trim(),
    "## Markup",
    `${c.classes.root ? `The class \`fp-${c.name}\` goes on: ${c.element}` : `It is a ${c.element}`}. Astro and React: ${c.react.map((r) => `\`${r}\``).join(", ")}.${c.astro ? ` Only Astro: ${c.astro.map((a) => `\`${a}\``).join(", ")}.` : ""}`,
    c.uses?.length && `It also needs the stylesheet of ${c.uses.map(link).join(", ")}.`,
    needed.length &&
      `It needs the shared script \`${needed.join("`, `")}\`, which \`start()\` runs. The Astro component brings it.`,
    c.scripts?.includes("marks") &&
      "With the shared script `marks`, which comes in the same ways, its mark moves to the new current item. Without it the mark is there at once.",
    parts.length && table(["Class", "For"], parts),
    attributes.length && table(["Attribute", "Prop", "Values", "Default", "Meaning"], attributes),
    properties.length && table(["Property", "Prop", "For"], properties),
    "## Examples",
    ...c.examples.map((e) =>
      [
        `### ${e.name}`,
        e.about,
        `\`\`\`html\n${e.html}\n\`\`\``,
        `\`\`\`astro\n${e.astro}\n\`\`\``,
        `\`\`\`tsx\n${e.react}\n\`\`\``,
      ]
        .filter(Boolean)
        .join("\n\n"),
    ),
  ]
    .filter(Boolean)
    .join("\n\n")
    .replaceAll(/\]\(\.\.\/([\w-]+)\/\)/g, "]($1.md)")
    .replaceAll(/\]\((?:\.\.\/)+docs\/([\w-]+)\.md\)/g, "](../$1.md)")
    .concat("\n");
}

/** The index: short enough to be read every time, with one line for each component. */
export function agentsMd(components: Component[]): string {
  const rows = (group: Group): string =>
    components
      .filter((c) => c.group === group)
      .map((c) => `- [${c.name}](docs/components/${c.name}.md): ${c.summary}`)
      .join("\n");
  return `# Fireproof, for agents

A design system: tokens, stylesheets, Astro and React components and small scripts. The HTML is the contract, and Astro
and React write the same HTML. Read the page of a component before you use it.

## Rules

- Use a component or a pattern that exists before you write CSS. Look below, then in [patterns](docs/patterns.md).
- Never write a \`style\` for layout, type or color. Use \`Row\`, \`Stack\` or another component, or a class of your own with
  tokens. In HTML, \`style\` only sets a property that a component lists, such as \`--fp-list-columns\`.
- Take every color, size and space from a token, \`var(--fp-…)\`. A raw color is right in one theme only.
- A look is \`data-variant\` in HTML and \`variant\` in Astro and React. Leave out the default.
- The accent marks what is chosen or current, and the one main action. Nothing else.
- Set things apart with hairlines and space. No shadows, gradients or box in a box. Corners are square, except in panels.
- Nothing changes size or place on load, hover or choice.
- Serif for reading. Mono for what is typed, counted or copied.
- Words are plain: sentence case, digits, no em dashes, no middle dots, no slogans. See [voice](docs/voice.md).
- Look at the result in both themes, at 390px and 1280px.

## Set up

- CSS: \`@fireproofed/design/css/fonts.css\` and \`css/core.css\`. Astro and React components bring their own stylesheet.
  In plain HTML use \`css/all.css\`.
- Astro: \`import Button from "@fireproofed/design/astro/Button.astro"\`. One path for each component, and each brings the
  script it needs. Text goes in a prop, and markup in the slot with the name of that prop.
- React: \`import { Button } from "@fireproofed/design/react"\`. What needs script starts it. Elsewhere call \`start()\` from
  \`@fireproofed/design/scripts\` once in the browser.
- \`Input\`, \`Textarea\`, \`Select\`, \`Slider\`, \`RadioGroup\` and \`Segmented\` take \`label\`, \`hint\` and \`error\`.
  \`Checkbox\`, \`Switch\` and \`Radio\` take their words as children, with a \`hint\`, and a \`Checkbox\` an \`error\` too. React
  makes the ids, and in Astro they follow from the \`id\` or the \`name\`. \`Select\`, \`RadioGroup\` and \`Segmented\` take
  \`options\`.
- State, in React only: \`value\` or \`checked\` with \`onChange\` on \`Input\`, \`Textarea\`, \`Checkbox\`, \`Switch\` and
  \`Radio\`, \`value\` with \`onValueChange\` on the others, and \`open\` with \`onClose\` on a \`Dialog\`.
- Text in Markdown: [markdown](docs/markdown.md). Never write a second renderer.
- Other frameworks: [frameworks](docs/frameworks.md). All of it as data: \`components.json\`, \`tokens.json\`.
- Switches, on any element: \`data-theme="light|dark"\`, \`data-density="compact"\`, \`data-surface="panels"\`,
  \`data-focus="accent"\`.

## Components

${(Object.keys(GROUPS) as Group[]).map((g) => `### ${GROUPS[g]}\n\n${rows(g)}`).join("\n\n")}

## The rest

[Principles](docs/principles.md), [color](docs/color.md), [type](docs/type.md), [space](docs/space.md),
[panels and density](docs/panels.md), [Markdown](docs/markdown.md), [accessibility](docs/accessibility.md).
`;
}
