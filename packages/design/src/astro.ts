/** What the Astro components share. Every function here runs once for each component on a page, so keep them small. */

import type { HTMLAttributes } from "astro/types";

/** `Astro.slots`, as far as it is used here. */
interface Slots {
  has(name: string): boolean;
  render(name: string): Promise<string>;
}

/** What a part takes as a prop when it can also be a slot. A condition can leave nothing, as in `late && "Too late"`. */
export type Text = string | number | false | null | undefined;

/** Short facts: one, or a list with a text for each. */
export type Meta = Text | readonly Text[];

/** What is inside a component with only named slots. 2 of them are a list, and text without a slot is refused. */
export type OnlySlots = unknown[] | undefined;

/** Whether the page gave a slot. By itself `has` also finds what every object has, such as for a heading "Constructor". */
const has = (slots: Slots, name: string): boolean => Object.hasOwn(slots, name) && slots.has(name);

/** The class of a component, and the ones the page adds. */
export const classes = (own: string, more: string | null | undefined): string =>
  more ? `${own} ${more}` : own;

/** What a screen reader calls it: words that don't show, or the id of what says it on the page already. */
export type Announced = { "aria-label": string } | { "aria-labelledby": string };

/** What names a control: words inside, or one of these where there is no room for them, such as in a table. */
export type Named = Announced | { children: unknown };

/** The words around a control. `class` and `style` go around them too. */
interface Around {
  /** What the control is for. It always shows. Or the slot `label`. */
  label?: Text;
  /** What to know before filling it in. Or the slot `hint`. */
  hint?: Text;
  /** What is wrong and how to fix it. It marks the control as wrong as well. Or the slot `error`. */
  error?: Text;
  /** `row` puts the label beside the control, in a `FieldGroup` with room for both. Set it there for all of them. */
  layout?: "stack" | "row" | undefined;
}
/** A label, or one of these where something else on the page says it, such as the head of a table. */
export type Labelled = Around & ({ label: string | number } | { id: string } | Announced);

/** The same where all the slots have names. The label can be in one, and the types only see that there is something. */
export type LabelledOrSlot = Labelled | (Around & { name: string; children: unknown });

/** One answer. A string is both its value and its words. */
export type Option =
  | string
  | { value: string; label: string; hint?: string | undefined; disabled?: boolean | undefined };

export const optionOf = (option: Option): Exclude<Option, string> =>
  typeof option === "string" ? { value: option, label: option } : option;

/**
 * Astro marks what a page's own `<style>` is for with an attribute beside the `class`. For a component that gives its
 * class to the outer element and the rest to a control, this is what the outer one needs of it.
 */
export function scope(rest: object, more: string | null | undefined): Record<string, unknown> {
  const mark: Record<string, unknown> = {};
  if (more)
    for (const [name, value] of Object.entries(rest))
      if (name.startsWith("data-astro-cid-")) mark[name] = value;
  return mark;
}

type Style = HTMLAttributes<"div">["style"];

/** Custom properties, and after them the style the page adds, which Astro takes as text or as an object. */
export function styles(own: Record<string, string | undefined>, more: Style): Style {
  let text = "";
  for (const name in own) if (own[name]) text += `${name}:${own[name]};`;
  if (!text) return more;
  if (typeof more === "string") return text + more;
  for (const [name, value] of Object.entries(more ?? {}))
    if (value || value === 0) text += `${kebab(name)}:${value};`;
  return text;
}
const kebab = (name: string): string =>
  name.startsWith("--") ? name : name.replaceAll(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
export const escape = (text: string): string => text.replaceAll(/[&<>"]/g, (c) => ENTITIES[c] ?? c);

/** Markup that one component hands on to another in the place of a text. */
class Html {
  readonly html: string;
  constructor(html: string) {
    this.html = html;
  }
}

/** What a condition leaves behind, such as `{date && "Today"}` without a date. */
const nothing = (text: unknown): boolean =>
  text === undefined || text === null || text === "" || typeof text === "boolean";

/** A text as HTML, for what is not a slot. */
export function written(name: string, text: unknown): string {
  if (nothing(text)) return "";
  if (text instanceof Html) return text.html;
  if (typeof text === "object")
    throw new Error(`Markup goes in the slot "${name}", not in a prop.`);
  return escape(String(text));
}

/** Short facts as one part. In a list, each gets the element of its own that it needs. */
export function metaOf(meta: Meta): Text {
  if (typeof meta !== "object" || meta === null) return meta;
  const facts = meta.map((fact) => written("meta", fact)).filter(Boolean);
  // It stands for a text, as in `read`.
  return new Html(facts.map((fact) => `<span>${fact}</span>`).join("")) as unknown as string;
}

/**
 * What is in a part, as HTML: markup in the slot, or else the text in the prop of the same name. A slot can turn out to
 * hold nothing, as with `{date && <time slot="meta" />}` or one that a component of the page passes on, and
 * `Astro.slots.has` says yes to it.
 *
 * It comes without the space that a formatter puts around it. Only a slot that was given is waited for, so a component
 * without one is drawn in one go.
 */
export function fill(slots: Slots, name: string, text?: Text): string | Promise<string> {
  if (!has(slots, name)) return written(name, text);
  return slots.render(name).then((html) => html.trim() || written(name, text));
}

/** Goes on with something that may have to be waited for. Never call it `then`: a module with that is taken for a promise. */
export const when = <T, R>(value: T | Promise<T>, draw: (value: T) => R): R | Promise<R> =>
  value instanceof Promise ? value.then(draw) : draw(value);

/** A part that is only there when it holds something. `draw` gets what that is as HTML. */
export const part = <T>(
  slots: Slots,
  name: string,
  text: Text,
  draw: (html: string) => T,
): T | undefined | Promise<T | undefined> =>
  when(fill(slots, name, text), (html) => (html ? draw(html) : undefined));

/** The second part, when the first turns out to hold nothing. For a wrapper that is there for either of 2 parts. */
export const or = <T>(first: T | Promise<T>, second: () => T | Promise<T>): T | Promise<T> =>
  first instanceof Promise ? first.then((it) => it ?? second()) : (first ?? second());

interface Read {
  label: Text;
  hint: Text;
  error: Text;
  /** The value of `aria-describedby`. */
  by: string | undefined;
}
/**
 * The words around a control, ready to hand on, or nothing when it has no label: it then stands without a field. A slot is
 * read before the control is drawn, because it can turn out to be empty, and because the control names the ids of the hint
 * and the error. `tied` is for a label that names the control by its id too, which the one of a `fieldset` doesn't.
 */
export function read(
  slots: Slots,
  component: string,
  { label, hint, error }: Around,
  id: string | null | undefined,
  given?: string | null,
  tied = true,
): Read | undefined | Promise<Read | undefined> {
  const parts = [
    fill(slots, "label", label),
    fill(slots, "hint", hint),
    fill(slots, "error", error),
  ];
  // It stands for a text wherever that can be a slot.
  const as = (html = ""): Text => (html ? (new Html(html) as unknown as string) : undefined);
  const ready = ([name, help, wrong]: string[]): Read | undefined => {
    if (!name && (help || wrong))
      throw new Error(`${component} needs a label with its hint or error.`);
    if (!name) return undefined;
    if (!id && (tied || help || wrong))
      throw new Error(
        `${component} needs an id or a name with its ${tied ? "label" : "hint or error"}.`,
      );
    const by = [given, wrong && `${id}-error`, help && `${id}-hint`].filter(Boolean).join(" ");
    return { label: as(name), hint: as(help), error: as(wrong), by: by || undefined };
  };
  return parts.some((it) => it instanceof Promise)
    ? Promise.all(parts).then(ready)
    : ready(parts as string[]);
}

/** Stops the build when a part that has to be there is neither a prop nor a slot, which the types can't see. */
export function need(slots: Slots, component: string, name: string, text: unknown): void {
  if (nothing(text) && !has(slots, name))
    throw new Error(`${component} needs a ${name}, as the prop or in the slot "${name}".`);
}

/** The same for what can only be a slot. */
export function needSlot(slots: Slots, component: string, name: string): void {
  if (!has(slots, name)) throw new Error(`${component} needs something in the slot "${name}".`);
}

/** The ids taken on each page. Astro has one request for every page it draws, also in a build. */
const takenIds = new WeakMap<Request, Set<string>>();

/**
 * An id that no other component with this prefix has on the page, as from React's `useId`.
 * It is made from what the component shows so it does not shift between builds.
 */
export function ownId(page: Request, prefix: string, seed: unknown): string {
  let hash = 0;
  for (const letter of JSON.stringify(seed))
    hash = (Math.imul(hash, 31) + (letter.codePointAt(0) ?? 0)) | 0;
  const first = `fp-${prefix}-${(hash >>> 0).toString(36)}`;

  let taken = takenIds.get(page);
  if (!taken) takenIds.set(page, (taken = new Set()));
  let id = first;
  for (let n = 2; taken.has(id); n++) id = `${first}-${n}`;
  taken.add(id);
  return id;
}
