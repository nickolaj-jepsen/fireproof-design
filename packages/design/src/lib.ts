import type { ComponentProps, ComponentType, ReactNode, Ref, RefCallback } from "react";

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

/**
 * Whether this is the current one. `true` becomes "page" where the links are pages, and "true" where they are
 * things. Give the word yourself when it's the other one, such as for a page above the one the reader is on.
 */
export type Current = boolean | "page" | "true";

export const currentAs = (
  word: "page" | "true",
  current: Current | undefined,
): "page" | "true" | undefined => (current === true ? word : current || undefined);

/** What a screen reader calls it: words that don't show, or the id of what says it on the page already. */
export type Announced = { "aria-label": string } | { "aria-labelledby": string };

/** What names a control: words inside, or one of these where there is no room for them, such as in a table. */
export type Named = Announced | { children: ReactNode };

/** Joins class names and leaves out what is not set. */
export const cx = (...names: (string | false | null | undefined)[]): string =>
  names.filter(Boolean).join(" ");

/** An attribute's value, or nothing when it is the default, so the markup stays as short as the HTML docs. */
export const unless = <T>(fallback: T, value: T | undefined): T | undefined =>
  value === fallback ? undefined : value;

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

/** Does something to an element after each render, and hands the element on to the page's own `ref`. */
export const after =
  <E extends Element>(
    ref: Ref<E> | undefined,
    act: (element: E) => void | (() => void),
  ): RefCallback<E> =>
  (element) => {
    if (!element) return;
    const undo = act(element);
    const done = typeof ref === "function" ? ref(element) : undefined;
    if (ref && typeof ref === "object") ref.current = element;
    return () => {
      undo?.();
      if (typeof done === "function") done();
      else if (typeof ref === "function") ref(null);
      else if (ref) ref.current = null;
    };
  };

/**
 * Keeps a control on what your state says. React resets a form after its action, and the browser then shows and sends
 * what the control started with, while the state still has the last choice.
 */
export const keep = <E extends HTMLInputElement | HTMLSelectElement>(
  ref: Ref<E> | undefined,
  put: (control: E) => void,
): RefCallback<E> =>
  after(ref, (control) => {
    put(control);
    const { form } = control;
    // The values are back at their start only after the event.
    const again = (): unknown => setTimeout(() => put(control));
    form?.addEventListener("reset", again);
    return () => form?.removeEventListener("reset", again);
  });
/** The same for what is on or off. A server can draw one that is on for good, and there a `ref` is an error. */
export const keepChecked = ({
  checked,
  onChange,
  ref,
}: Pick<ComponentProps<"input">, "checked" | "onChange" | "ref">): {
  ref?: Ref<HTMLInputElement>;
} => {
  if (checked !== undefined && onChange)
    return { ref: keep(ref, (input) => (input.checked = checked)) };
  return ref ? { ref } : {};
};
