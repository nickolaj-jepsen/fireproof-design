import {
  type ComponentProps,
  type ComponentType,
  createElement,
  Fragment,
  isValidElement,
  type ReactNode,
  type RefCallback,
} from "react";

export { type Current, currentAs, openerName, unless } from "./attributes.ts";

declare module "react" {
  // React writes both to the page, but its types don't have them yet.
  interface ButtonHTMLAttributes<T> {
    /** What the button does to the element `commandfor` names. One of your own starts with `--`. */
    command?:
      | "show-modal"
      | "close"
      | "request-close"
      | "show-popover"
      | "hide-popover"
      | "toggle-popover"
      | `--${string}`;
    /** The id of a dialog or a popover. */
    commandfor?: string;
  }
}

/**
 * What draws a link: `a`, or the link of a router, such as the one of Next.js. It gets the `href`, the class and
 * everything else that would go on the `a`.
 */
export type LinkElement = "a" | ComponentType<ComponentProps<"a"> & { href: string }>;

/** What a screen reader calls it: words that don't show, or the id of what says it on the page already. */
export type Announced = { "aria-label": string } | { "aria-labelledby": string };

/** What names a control: words inside, or one of these where there is no room for them, such as in a table. */
export type Named = Announced | { children: ReactNode };

/** Joins class names and leaves out what is not set. */
export const cx = (...names: (string | false | null | undefined)[]): string =>
  names.filter(Boolean).join(" ");

/** Whether a part holds something. A count of 0 does, and what a condition leaves behind doesn't. */
export const isThere = (part: ReactNode): boolean =>
  part !== undefined && part !== null && part !== "" && typeof part !== "boolean";

/** Short facts. In a list, each text gets the element of its own that it needs, and markup has one already. */
export function metaOf(meta: ReactNode): ReactNode {
  if (!Array.isArray(meta)) return meta;
  const facts = meta
    .filter(isThere)
    .map((fact) => (isValidElement(fact) ? fact : createElement("span", null, fact)));
  // Handed on one by one, because React wants a key for each in a list.
  return facts.length > 0 && createElement(Fragment, null, ...facts);
}

/** One answer. A string is both its value and its words. */
export type Option =
  | string
  | { value: string; label: ReactNode; hint?: ReactNode; disabled?: boolean };
/** The value of an option, so that a default or a handler that doesn't fit is a type error. */
export type ValueOf<O extends Option> = O extends { value: infer V extends string }
  ? V
  : O extends string
    ? O
    : never;

export const optionOf = (option: Option): Exclude<Option, string> =>
  typeof option === "string" ? { value: option, label: option } : option;

/** Your state holds the value, or the browser does. */
export type Value<T> =
  | { value: T; onValueChange: (value: T) => void; defaultValue?: undefined }
  | { value?: undefined; onValueChange?: (value: T) => void; defaultValue?: T };

/** What puts the state back in a control, as it was drawn last. */
const latest = new WeakMap<Element, () => void>();

/**
 * Keeps a control on what your state says. React resets a form after its action, and the browser then shows and sends
 * what the control started with, while the state still has the last choice.
 *
 * It is the `ref` of the element around the control, so that the page's own `ref` is on the control and stays as it is.
 */
export const keep =
  <E extends HTMLInputElement | HTMLSelectElement>(
    put: (control: E) => void,
  ): RefCallback<Element> =>
  (around) => {
    const control = around?.querySelector<E>("input, select");
    if (!control) return undefined;
    latest.set(control, () => put(control));
    put(control);
    const { form } = control;
    // The values are back at their start only after the event, and the state may be drawn again before that.
    const again = (): unknown => setTimeout(() => latest.get(control)?.());
    form?.addEventListener("reset", again);
    return () => form?.removeEventListener("reset", again);
  };
/** The same for what is on or off. A server can draw one that is on for good, and there a `ref` is an error. */
export const keepChecked = ({
  checked,
  onChange,
}: Pick<ComponentProps<"input">, "checked" | "onChange">): { ref?: RefCallback<Element> } =>
  checked !== undefined && onChange
    ? { ref: keep<HTMLInputElement>((input) => (input.checked = checked)) }
    : {};
