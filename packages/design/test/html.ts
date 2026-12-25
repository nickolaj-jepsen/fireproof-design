import { type DefaultTreeAdapterTypes, parseFragment } from "parse5";

type Node = DefaultTreeAdapterTypes.ChildNode;

export interface Seen {
  classes: Set<string>;
  /** Each `name=value` that was set, and `name` for one without a value. */
  attributes: Set<string>;
}

// Written differently in React and HTML, and the same to a browser.
const EMPTY_IS_TRUE = new Set([
  "checked",
  "disabled",
  "hidden",
  "multiple",
  "open",
  "readonly",
  "required",
  "selected",
]);

const style = (value: string): string =>
  value
    .split(";")
    .map((d) => d.replace(/\s*([:,])\s*/g, "$1").trim())
    .filter(Boolean)
    .join(";");

function draw(node: Node, depth: number, seen: Seen): string {
  const pad = "  ".repeat(depth);
  if (node.nodeName === "#text") {
    const text = (node as DefaultTreeAdapterTypes.TextNode).value;
    return text;
  }
  if (node.nodeName === "#comment") return "";
  const el = node as DefaultTreeAdapterTypes.Element;
  const attributes = el.attrs
    .map(({ name, value }) => {
      if (name === "class") for (const c of value.split(/\s+/)) seen.classes.add(c);
      seen.attributes.add(value === "" ? name : `${name}=${value}`);
      if (EMPTY_IS_TRUE.has(name)) return name;
      return `${name}="${name === "style" ? style(value) : value}"`;
    })
    .toSorted();
  const open = `${pad}<${[el.tagName, ...attributes].join(" ")}>`;
  // Space at the edge of a block or a flex row is not drawn. Between words it is.
  const keep = el.tagName === "pre" || el.tagName === "textarea";
  const lines: string[] = [];
  let text = "";
  const flush = (): void => {
    const t = keep ? text : text.replace(/\s+/g, " ").trim();
    if (t) lines.push(`${pad}  ${t}`);
    text = "";
  };
  for (const child of el.childNodes) {
    if (child.nodeName === "#text") text += draw(child, 0, seen);
    else {
      flush();
      const drawn = draw(child, depth + 1, seen);
      if (drawn) lines.push(drawn);
    }
  }
  flush();
  return [open, ...lines].join("\n");
}

/** The markup as an outline that is the same for the same elements, whoever wrote it and however. */
export function outline(html: string): { text: string; seen: Seen } {
  const seen: Seen = { classes: new Set(), attributes: new Set() };
  const text = parseFragment(html)
    .childNodes.map((n) => draw(n, 0, seen))
    .filter((t) => t.trim())
    .join("\n");
  return { text, seen };
}
