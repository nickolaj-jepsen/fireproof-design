/** What the React and the Astro components work out in the same way. */

/**
 * Whether this is the current one. `true` becomes "page" where the links are pages, and "true" where they are
 * things. Give the word yourself when it's the other one, such as for a page above the one the reader is on.
 */
export type Current = boolean | "page" | "true";

export const currentAs = (
  word: "page" | "true",
  current: Current | undefined,
): "page" | "true" | undefined => (current === true ? word : current || undefined);

/** An attribute's value, or nothing when it is the default, so the markup stays as short as the HTML docs. */
export const unless = <T>(fallback: T, value: T | undefined): T | undefined =>
  value === fallback ? undefined : value;

/**
 * What a button is called that opens a panel: the name of the panel, which also says what it belongs to. Only when the
 * words on the button are in it, because people who use their voice say those.
 */
export const openerName = (label: string, panel: string | null | undefined): string | undefined =>
  panel?.toLowerCase().includes(label.toLowerCase()) ? panel : undefined;
