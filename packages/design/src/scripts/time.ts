/** How something goes from one place to another: off at once, and slowly into its place. */
export const MOVE = "cubic-bezier(0.3, 0, 0.1, 1)";

/** Twice the time a color takes, in ms. It is 0 for people who ask for less motion, and while a page is first drawn. */
export function time(item: Element): number {
  const fade = getComputedStyle(item).getPropertyValue("--fp-fade").trim();
  return 2 * Number.parseFloat(fade) * (fade.endsWith("ms") ? 1 : 1000) || 0;
}
