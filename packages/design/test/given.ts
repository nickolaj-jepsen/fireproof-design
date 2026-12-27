import { createElement, type ReactElement, type ReactNode } from "react";
import { AllPictures } from "../src/gallery-choice.tsx";

/** Markup that has to be there, in a slot in Astro and in the prop of the same name in React. */
export const markup: Record<string, Record<string, { astro: string; react: ReactNode }>> = {
  GridTile: {
    picture: { astro: '<img alt="">', react: createElement("img", { alt: "" }) },
  },
};

const inGallery = (children: ReactElement): ReactElement =>
  createElement(AllPictures, {
    label: "Pictures",
    expand: "Expand",
    sets: ["Morning"],
    bar: "",
    first: undefined,
    children,
  });
/** What a part has to stand in with React, which adds nothing to the HTML. */
export const inside: Record<string, (part: ReactElement) => ReactElement> = {
  GalleryItem: inGallery,
  GallerySet: inGallery,
};

/** The least that each component has to be given, in the names React and Astro share. The rest need nothing. */
export const given: Record<string, Record<string, unknown>> = {
  Action: { icon: "download", href: "/bag-comb.stl" },
  Checkbox: { id: "shut" },
  Code: { code: "const size = 4;" },
  Command: { command: "nix run nixpkgs#ember" },
  Contents: { headings: [{ depth: 2, slug: "why", text: "Why" }] },
  Details: { summary: "All 12 files" },
  Dialog: { id: "remove", title: "Remove it" },
  Empty: { title: "Nothing here" },
  Fact: { label: "Size" },
  Field: { id: "size", label: "Size" },
  FieldSet: { label: "Size" },
  FileFolder: { name: "stl" },
  FileRow: { name: "bag-comb.stl" },
  Filter: { list: "parts", things: "parts" },
  Footnote: { id: "fog" },
  FootnoteRef: { note: "fog", n: 1 },
  Gallery: { "aria-label": "Pictures of the bag comb" },
  GalleryItem: { name: "Front" },
  GallerySet: { name: "Morning" },
  GridTile: { name: "Fog on the fjord", href: "/fog" },
  Icon: { name: "close" },
  Intro: { title: "Bag comb" },
  Item: { name: "Bag comb" },
  Link: { href: "/bag-comb" },
  ListRow: { name: "Bag comb" },
  Masthead: { name: "Fireproof", href: "/" },
  Menu: { id: "more" },
  Nav: { "aria-label": "Parts" },
  NavGroup: { title: "Kitchen" },
  NavLink: { href: "/bag-comb" },
  Pager: { "aria-label": "Parts", next: { href: "/bag-comb", title: "Bag comb" } },
  Panel: { title: "Agents" },
  Plate: { src: "/fog.webp", alt: "Fog", width: 1200, height: 800 },
  Popover: { id: "install", "aria-label": "Install spellfix" },
  Progress: { id: "upload", label: "Upload", value: 40, max: 100 },
  ProgressBar: { value: 40, max: 100 },
  CopyButton: { value: "#CF6A4C" },
  Radio: { name: "size", value: "4k" },
  RadioGroup: {
    "aria-label": "Size",
    name: "size",
    options: ["2K", { value: "4k", label: "4K", hint: "Large" }],
  },
  Select: { "aria-label": "Size", name: "size" },
  Release: { version: "0.2.0" },
  Section: { id: "files", title: "Files" },
  Segmented: { "aria-label": "Size", name: "size", options: ["2K", { value: "4k", label: "4K" }] },
  SegmentedLink: { href: "/4k" },
  SegmentedNav: { "aria-label": "Size" },
  Slider: { id: "infill" },
  Step: { name: "bag-comb.scad" },
  Tab: { id: "nix", label: "Nix" },
  Tabs: { "aria-label": "Install with" },
  Table: { id: "sizes", caption: "Sizes" },
};

/** These draw no children, or give them another meaning than the words of a page. */
export const childless = new Set(
  "Code Contents Command Filter FootnoteRef Icon Input Pager Plate Progress ProgressBar Slider Textarea ThemePicker".split(
    " ",
  ),
);

/** Props that draw another element, or the same one in another place. No example has all of them. */
export const others: Record<string, Record<string, unknown>[]> = {
  Fact: [{ mono: true }],
  Facts: [{ layout: "columns" }],
  Footnote: [{ backLabel: "Back" }],
  Footer: [{ end: "Built today" }],
  Intro: [{ meta: "1.2.0" }, { meta: ["1.2.0", "GPL-3.0"] }],
  GridTile: [{ meta: ["3 g", 15] }],
  Item: [
    { href: "/bag-comb", current: true, meta: "21 g" },
    { variant: "card" },
    { meta: ["21 g", "", "a <b>", false, 0] },
    { meta: [] },
    { meta: [false, null] },
  ],
  List: [{ layout: "stack" }],
  ListRow: [
    { text: "Keeps 6 bags apart", end: "4 min" },
    { text: "a <b>", end: 0 },
    { text: false, end: "" },
  ],
  Masthead: [{ end: "1.2.0" }],
  NavLink: [{ icon: "search", count: 0 }],
  Page: [{ as: "main" }],
  PageMain: [{ as: "div" }],
  PageRail: [{ as: "aside" }],
  Pager: [
    { prev: { href: "/clip", title: "a <b>" }, code: true },
    { prev: { href: "/clip", title: "Clip" }, prevLabel: "Older", nextLabel: "Newer" },
    { prev: false, next: null },
  ],
  Popover: [
    { label: "Install" },
    { label: "install", id: "nix", variant: "underline" },
    { label: "How" },
  ],
  Panel: [
    { as: "aside" },
    { as: "div", flush: true },
    { level: 3 },
    { reading: true, front: true },
  ],
  Panels: [{ as: "main" }, { variant: "panes" }],
  Plate: [{ href: "/fog", caption: "Fog", credit: "Ida Holm" }, { credit: "Ida Holm" }],
  Prose: [{ as: "article", size: "small" }],
  // Each control with the words around it, which it draws itself.
  Input: [
    { name: "size", label: "Size", hint: "In mm", error: "Too large", layout: "row" },
    { id: "wide", name: "size", label: "Size", hint: "In mm", "aria-invalid": "false" },
    {
      id: "wide",
      label: "Size",
      hint: "In mm",
      "aria-describedby": "note",
      style: { color: "red" },
    },
  ],
  Textarea: [
    { name: "size", label: "Size", hint: "In mm", error: "Too large", variant: "underline" },
  ],
  Select: [
    { label: "Size", hint: "In mm", error: "Too large", options: ["2K", "4K"] },
    { label: "Size", options: [{ value: "4k", label: "4K", disabled: true }] },
  ],
  Slider: [
    { label: "Size", hint: "In mm", error: "Too large", unit: " mm", max: 200, step: 0.5 },
    { unit: "%" },
    { unit: "", min: -100, step: 0.25 },
  ],
  Segmented: [
    { label: "Size", hint: "In mm", error: "Too large", required: true },
    { label: "Size", role: "group" },
    { variant: "underline", disabled: true },
  ],
  RadioGroup: [
    { label: "Size", hint: "In mm", error: "Too large", required: true },
    { disabled: true },
  ],
  Menu: [
    { label: "More" },
    { label: "More", variant: "icon", icon: "settings" },
    { label: "More", variant: "underline" },
  ],
  MenuItem: [{ divider: true }],
  Dialog: [{ scroll: true }, { form: true }],
  GalleryItem: [{ caption: "From the front", thumb: "/thumb.webp", full: false }],
  Code: [
    { code: "a <b>\n  c", marks: { 1: "added" }, name: "a.ts", copy: true },
    { code: "a <b>\n  c", wrap: true },
    {
      code: 'let a = "b"',
      lang: "ts",
      highlight: () => [
        [
          { content: "let", color: "red", bold: true },
          { content: ' a = "b"', italic: true },
          { content: " " },
        ],
      ],
    },
  ],
  Table: [
    { caption: undefined, "aria-label": "Sizes", minWidth: "30rem" },
    { "aria-label": "All" },
  ],
  Row: [{ gap: "tight" }, { gap: "wide" }],
  Section: [{ count: 0, level: 3 }],
  Step: [{ end: "Fits", open: true }],
  StepLine: [{ end: "24 mm" }],
  Steps: [{ value: 4, max: 7, barLabel: "Checks done" }],
};
