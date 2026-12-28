import { createElement, type ReactElement, type ReactNode } from "react";
import { AllPictures } from "../src/gallery-choice.tsx";

/** Markup that has to be there, in a slot in Astro and in the prop of the same name in React. */
export const markup: Record<string, Record<string, { astro: string; react: ReactNode }>> = {
  Chart: { table: { astro: "<table></table>", react: createElement("table") } },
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
  Bar: { value: 967 },
  Chart: { title: "Runs a day", text: "The most on Dec 8." },
  ChartColumns: {
    "aria-label": "Runs a day",
    columns: [
      {
        value: 3,
        part: 1,
        read: ["Dec 8", "3 runs", "1 failed"],
        date: "Dec 8",
        failed: "1 failed",
      },
      { value: null },
      { value: 0, text: 0, open: true, apart: true },
    ],
  },
  ChartLines: {
    "aria-label": "Runs a day",
    series: [{ values: [1, 2], text: 2 }],
    start: "Mon",
    end: "Tue",
  },
  Meter: { label: "Budget in December", text: "$43.10", value: 43.1, max: 40 },
  MeterBar: { value: 43.1, max: 40 },
  Runs: {
    title: "Nightly backup",
    text: "1 of the last 3 runs passed.",
    runs: ["passed", "off", "failed"],
    start: "Dec 25",
    end: "Dec 27",
  },
  RunsKey: { state: "failed", label: "Failed" },
  RunsStrip: { runs: ["passed", "off", "failed"], "aria-label": "1 of the last 3 runs passed" },
  SplitPart: { value: 742, label: "Pictures" },
  Timeline: {
    id: "run",
    caption: "Update the icons",
    max: 90,
    scale: [
      { at: 0, text: "0 min" },
      { at: 60, text: "1" },
    ],
  },
  TimelineStep: { name: "Read the icons", start: 0, took: 38, startText: "0:00", tookText: "0:38" },
  Trend: { values: [2, 4, 3], "aria-label": "3 weeks, steady" },
  Action: { icon: "download", href: "/bag-comb.stl" },
  Checkbox: { id: "shut" },
  Code: { code: "const size = 4;" },
  ColorInput: { id: "accent" },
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
  Swatches: { colors: ["#1C1B1A", "var(--fp-accent)"] },
  Tab: { id: "nix", label: "Nix" },
  Tabs: { "aria-label": "Install with" },
  Table: { id: "sizes", caption: "Sizes" },
};

/** These draw no children, or give them another meaning than the words of a page. */
export const childless = new Set(
  "Bar ChartColumns ChartLines Code ColorInput Contents Command Filter FootnoteRef Icon Input Meter MeterBar Pager Plate Progress ProgressBar RunsStrip Slider SplitPart Swatches Textarea ThemePicker Trend".split(
    " ",
  ),
);

/** Props that draw another element, or the same one in another place. No example has all of them. */
export const others: Record<string, Record<string, unknown>[]> = {
  Bar: [
    { max: 1284, before: 1150 },
    { value: 0, max: 0 },
    { value: null, before: 0 },
  ],
  ChartColumns: [{ limit: { value: 2, text: "Limit 2" }, height: 4 }, { max: 0 }, { columns: [] }],
  ChartLines: [
    {
      series: [
        { name: "A", values: [1, null, 3], text: 3, mark: { at: 0, text: 1 } },
        { name: "B", values: [2, 2], text: 2, rest: true },
      ],
      height: 5,
    },
    { series: [{ values: [null], text: "none" }], max: 10 },
    { series: [] },
  ],
  Fact: [{ mono: true }, { change: "17 fewer than before" }],
  Facts: [{ size: "large" }, { layout: "columns" }, { layout: "stack", labelWidth: "6rem" }],
  Meter: [
    {
      limit: "of $40",
      status: "$3.10 over",
      mark: { at: 33.55, text: "Even pace" },
      scale: ["0", "$40"],
      ticks: 40,
    },
    { value: 0, max: 0, scale: [] },
    { value: null, state: "warning" },
  ],
  MeterBar: [{ value: null }, { value: 58, max: 60, state: "warning", ticks: 6 }, { value: 40 }],
  Runs: [{ status: "Running" }, { runs: [], start: undefined, end: undefined }],
  RunsStrip: [{ "aria-label": undefined, "aria-hidden": true }, { runs: [] }],
  Split: [{ numberWidth: "5ch" }],
  SplitPart: [
    { value: 1284, text: "1,284", main: true },
    { value: 48, label: "Failed", state: "failed" },
    { value: 0, label: "Failed", state: "failed" },
    { value: 0.5, label: "Slow", state: "warning", style: { color: "red" } },
  ],
  Timeline: [
    { max: 0, scale: [] },
    {
      caption: undefined,
      "aria-label": "Steps",
      scale: [
        { at: 0, text: "0" },
        { at: 30, text: "30" },
        { at: 80, text: "80" },
      ],
    },
    { stepHead: "Trin", startHead: "Start", tookHead: "Tid", minWidth: "30rem" },
  ],
  TimelineStep: [
    { start: null, took: null, startText: "Not yet", tookText: "Not yet" },
    { href: "/read", state: "failed", current: true },
    { state: "running", stateText: "I gang", current: "page" },
  ],
  Trend: [
    { values: [] },
    { values: [null, 9], max: 4 },
    { values: [0, 3], max: 0 },
    { "aria-label": undefined, "aria-hidden": true },
  ],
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
  ColorInput: [
    { label: "Accent", hint: "Of links", error: "Too dark", required: true },
    { "aria-label": "Accent", disabled: true, variant: "underline" },
    { pickLabel: "Choose a color", pattern: "#.{6}", placeholder: "None" },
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
