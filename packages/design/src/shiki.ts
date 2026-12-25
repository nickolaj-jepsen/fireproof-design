/**
 * Code highlighting for Shiki, in Astro, VitePress or on its own. Each color is a custom property, so one
 * build of the page is right in both themes.
 */
const color = (name: string): string => `var(--fp-code-${name})`;

export const fireproof = {
  name: "fireproof",
  // Shiki wants one of the two. The colors follow the page either way.
  type: "dark" as const,
  bg: "var(--fp-bg)",
  fg: color("text"),
  settings: [
    { settings: { foreground: color("text"), background: "var(--fp-bg)" } },
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: color("comment") },
    },
    {
      scope: ["keyword.operator", "punctuation", "meta.brace"],
      settings: { foreground: color("punctuation") },
    },
    {
      scope: ["keyword", "keyword.control", "storage", "storage.type", "variable.language"],
      settings: { foreground: color("keyword") },
    },
    {
      scope: ["string", "string.quoted", "punctuation.definition.string", "markup.inline.raw"],
      settings: { foreground: color("string") },
    },
    {
      scope: ["constant.numeric", "constant.language", "constant.character", "support.constant"],
      settings: { foreground: color("number") },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "meta.function-call entity.name.function",
        "entity.name.command",
        "support.function.builtin.shell",
      ],
      settings: { foreground: color("function") },
    },
    {
      scope: [
        "entity.name.type",
        "entity.name.class",
        "entity.other.inherited-class",
        "support.type",
        "support.class",
      ],
      settings: { foreground: color("type") },
    },
    {
      scope: [
        "support.type.property-name",
        "meta.object-literal.key",
        "variable.other.property",
        "variable.css",
      ],
      settings: { foreground: color("variable") },
    },
    {
      scope: ["entity.name.tag", "entity.other.attribute-name", "variable.parameter"],
      settings: { foreground: color("tag") },
    },
    {
      scope: ["markup.heading", "markup.bold"],
      settings: { foreground: color("text"), fontStyle: "bold" },
    },
    { scope: ["markup.italic"], settings: { fontStyle: "italic" } },
    { scope: ["markup.deleted", "invalid"], settings: { foreground: color("invalid") } },
    { scope: ["markup.inserted"], settings: { foreground: color("keyword") } },
  ],
};

interface Element {
  properties: Record<string, unknown>;
}
interface Context {
  addClassToHast(node: Element, name: string): unknown;
}

/** A transformer that gives what Shiki draws the classes and attributes of the code component. */
export const listing = (label = "Code") => ({
  name: "fireproof",
  pre(this: Context, node: Element): void {
    this.addClassToHast(node, "fp-code-body");
    Object.assign(node.properties, { role: "group", "aria-label": label, tabindex: "0" });
    // The component has both, in either theme.
    delete node.properties.style;
  },
  code(node: Element): void {
    node.properties["data-fp-copy-source"] = "";
  },
  line(this: Context, node: Element): void {
    this.addClassToHast(node, "fp-code-line");
  },
});

export default fireproof;
