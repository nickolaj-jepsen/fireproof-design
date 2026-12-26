/** What the Astro components of the gallery find in the HTML of what was put inside. */
import { escape, ownId } from "../../astro.ts";

const TAG =
  /<(img|video)\b((?:\s+[^\s=>"'/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?|\s*\/)*)\s*>/i;
const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
/** The text of an attribute. Each tool that writes HTML has its own way to write an ampersand. */
const plain = (html: string): string =>
  html.replaceAll(
    /&(?:#x([\da-f]{1,5})|#(\d{1,6})|(amp|lt|gt|quot|apos));/gi,
    (all, hex?: string, number?: string, name = "") =>
      NAMED[name.toLowerCase()] ??
      (hex || number ? String.fromCodePoint(hex ? Number.parseInt(hex, 16) : Number(number)) : all),
  );

/** The address of the first picture. A video has a still. */
export function fileIn(html: string): { src?: string | undefined; still?: string | undefined } {
  const [, tag = "", attributes = ""] = TAG.exec(html) ?? [];
  const valueOf = (name: string): string | undefined => {
    const found = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, "i");
    const [, double, single, bare] = found.exec(attributes) ?? [];
    const value = double ?? single ?? bare;
    return value ? plain(value) : undefined;
  };
  return tag.toLowerCase() === "video" ? { still: valueOf("poster") } : { src: valueOf("src") };
}

/** What an item is written with. Only what is around the items knows the rest. */
export const NAME = "fp-gallery";
export const EXPAND = "<!--fp-gallery-expand-->Expand";
const RADIO = `type="radio" name="${NAME}"`;

/** Makes one choice of the pictures in a set: a name for all of its radios, and the first one chosen. */
export function asChoice(page: Request, html: string): string {
  if (!html.includes(RADIO)) return html;
  const radio = `type="radio" name="${ownId(page, "gallery", html)}"`;
  return html.replace(RADIO, `${radio} checked`).replaceAll(RADIO, radio);
}

/** The names of the sets, which each of them leaves for the gallery in a comment. */
const SET = /<!--fp-gallery-set:(.*?)-->/g;
export const setMark = (name: string): string => `<!--fp-gallery-set:${escape(name)}-->`;
export const setsIn = (html: string): { sets: string[]; html: string } => ({
  sets: [...html.matchAll(SET)].map(([, name = ""]) => plain(name)),
  html: html.replaceAll(SET, ""),
});

/** Puts in the word on the links that open the large view. */
export const withExpand = (html: string, word = "Expand"): string =>
  html.replaceAll(EXPAND, () => escape(word));
