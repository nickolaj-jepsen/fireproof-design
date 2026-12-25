import type { ComponentProps, ComponentType, ReactNode } from "react";

declare module "react" {
  // React writes both to the page, but its types don't have them yet.
  interface ButtonHTMLAttributes<T> {
    /** What the button does to the element `commandfor` names, such as `show-modal`. */
    command?: string;
    /** The id of a dialog or a popover. */
    commandfor?: string;
  }
}

/**
 * What draws a link: `a`, or the link of a router, such as the one of Next.js. It gets the `href`, the class and
 * everything else that would go on the `a`.
 */
export type LinkElement = "a" | ComponentType<ComponentProps<"a"> & { href: string }>;

/**
 * Whether this is the current one. `true` becomes "page" where the links are pages, and "true" where they are
 * things. Give the word yourself when it's the other one, such as for a page above the one the reader is on.
 */
export type Current = boolean | "page" | "true";

export const currentAs = (
  word: "page" | "true",
  current: Current | undefined,
): "page" | "true" | undefined => (current === true ? word : current || undefined);

/** What names a control: words inside, or one of these where there is no room for them, such as in a table. */
export type Named =
  | { children: ReactNode }
  | { "aria-label": string }
  | { "aria-labelledby": string };

/** Joins class names and leaves out what is not set. */
export const cx = (...names: (string | false | null | undefined)[]): string =>
  names.filter(Boolean).join(" ");

/** An attribute's value, or nothing when it is the default, so the markup stays as short as the HTML docs. */
export const unless = <T>(fallback: T, value: T | undefined): T | undefined =>
  value === fallback ? undefined : value;
