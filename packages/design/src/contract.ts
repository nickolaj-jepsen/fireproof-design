import type { ReactNode } from "react";

export type Group = "page" | "content" | "charts" | "controls" | "feedback";

export interface Attribute {
  /** The React prop that sets it. Left out when the names are the same. */
  prop?: string;
  /** The values it takes, `boolean` when it is there or not, or `text` for anything else. */
  values: readonly string[] | "boolean" | "text";
  /** What it means when it is not there. */
  default?: string;
  about: string;
}

export interface Property {
  /** The React prop that sets it, when there is one. */
  prop?: string;
  about: string;
}

/**
 * What a component is, whatever draws it. The class names, attributes and markup listed here are public: a
 * wrapper for another framework is right when it gives the HTML of the examples.
 */
export interface Contract {
  /** The folder, the stylesheet, and the class after `fp-`. */
  name: string;
  title: string;
  group: Group;
  /** What it does, in one sentence. */
  summary: string;
  /** The element its class goes on. */
  element: string;
  /** What each class after `fp-<name>-` is for. */
  parts?: Record<string, string>;
  /** Attributes that belong to the component, on its root unless `about` says otherwise. */
  attributes?: Record<string, Attribute>;
  /** Custom properties a page may set. */
  properties?: Record<string, Property>;
  /** Other components whose stylesheets it needs. */
  uses?: readonly string[];
  /** The shared scripts it needs. Everything else about it works without script, and `marks` only moves its mark. */
  scripts?: readonly string[];
  /** The React components it exports. Astro has the same ones. */
  react: readonly string[];
  /** Astro components that React has no need for. */
  astro?: readonly string[];
}

export interface Example {
  name: string;
  /** What the example shows that its name does not say. */
  about?: string;
  /** The React version. The docs show its source. */
  react: ReactNode;
  /** The same thing in plain HTML, written by hand: this is the contract, and a test compares the two. */
  html: string;
  /**
   * Attributes for the frame the docs draw it in: `data-density` and the like, or `data-place`. That is `narrow` for as
   * much room as on a phone, `rail` for that of a rail, `window` for a layout that needs a whole window, which the docs
   * draw smaller, and `open` for a dialog or a popover that shows without its button. What is only there to show the
   * example goes here, because people copy its source.
   */
  frame?: Record<string, string>;
}

export const contract = (c: Contract): Contract => c;
export const examples = (list: Example[]): Example[] => list;
