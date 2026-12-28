import { matches } from "../matches.ts";
import { observe } from "./observe.ts";
import { listen, say } from "./say.ts";

const PAUSE_MS = 500;
const FIELD = "input[data-fp-filter]";
/** Where a key is text already. */
const TYPING = 'input:not([type="radio"], [type="checkbox"]), textarea, select, [contenteditable]';
const fields = (more = ""): HTMLInputElement[] => [
  ...document.querySelectorAll<HTMLInputElement>(FIELD + more),
];

/** As much of the page around a field as no other field is in. Its count and its message are in there. */
function around(field: Element): Element {
  let area = field;
  while (area.parentElement && area.parentElement.querySelectorAll(FIELD).length === 1)
    area = area.parentElement;
  return area;
}

function itemsOf(list: HTMLElement): HTMLElement[] {
  const marked = list.querySelectorAll<HTMLElement>("[data-fp-filter-item]");
  if (marked.length) return [...marked];
  // A row with only heads names the group under it.
  if (list instanceof HTMLTableElement)
    return [...list.tBodies].flatMap((body) => [...body.rows]).filter((r) => r.querySelector("td"));
  return [...list.children] as HTMLElement[];
}

/** In an item, but not to be read there: code, what opens over the page, such as a menu, and what is only a picture. */
const ELSEWHERE = "script, style, dialog, [popover], [inert]";

/** The text in an item, and the `alt` of its pictures. */
function textOf(node: Node): string {
  if (node instanceof Text) return node.data;
  if (node instanceof HTMLImageElement) return ` ${node.alt} `;
  return [...node.childNodes]
    .map((n) => (n instanceof Element && n.matches(ELSEWHERE) ? "" : textOf(n)))
    .join("");
}

const wordsOf = (item: HTMLElement): string =>
  `${textOf(item)} ${item.dataset.fpFilterWords ?? ""}`;

/** What this hid. What the page hides itself stays hidden. */
const ours = new WeakSet<Element>();
function hide(element: HTMLElement): void {
  if (element.hidden) return;
  element.hidden = true;
  ours.add(element);
}
function show(element: HTMLElement): void {
  if (ours.delete(element)) element.hidden = false;
}

/** Hides what holds no item to show, and opens a closed one that holds a match. */
function group(
  list: Element,
  all: HTMLElement[],
  shown: ReadonlySet<HTMLElement>,
  searching: boolean,
): void {
  const groups = new Map<HTMLElement, boolean>();
  for (const item of all)
    for (let at = item.parentElement; at && at !== list; at = at.parentElement)
      groups.set(at, groups.get(at) || shown.has(item));
  for (const [at, matches] of groups) {
    show(at);
    if (searching && !matches) hide(at);
    if (!(at instanceof HTMLDetailsElement)) continue;
    if (searching && matches && !at.open) {
      at.open = true;
      at.dataset.fpFilterOpened = "";
    } else if (!searching && at.dataset.fpFilterOpened !== undefined) {
      at.open = false;
      delete at.dataset.fpFilterOpened;
    }
  }
}

function write(element: Element | null, text: string): void {
  if (element && element.textContent !== text) element.textContent = text;
}

const listOf = (field: HTMLElement): HTMLElement | null =>
  document.getElementById(field.dataset.fpFilter ?? "");

/** The lists that were searched, and what looks for changes in each. */
const watched = new Map<HTMLElement, MutationObserver>();
/** Empty-state paragraphs created by this script, keyed by the list they follow. */
const nones = new Map<HTMLElement, HTMLElement>();

function watch(list: HTMLElement): void {
  if (watched.has(list)) return;
  // A framework may have drawn the field again since, so it is looked up each time.
  const observer = new MutationObserver(() => {
    const now = fields().find((f) => listOf(f) === list);
    if (now) apply(now);
  });
  observer.observe(list, { childList: true, subtree: true, characterData: true });
  watched.set(list, observer);
}

/** Nothing searches the list any more, so all of it is there again. */
function release(list: HTMLElement): void {
  watched.get(list)?.disconnect();
  watched.delete(list);
  nones.get(list)?.remove();
  nones.delete(list);
  const all = itemsOf(list);
  for (const item of [list, ...all]) show(item);
  group(list, all, new Set(all), false);
  const left = fields().map(around);
  for (const none of document.querySelectorAll<HTMLElement>("[data-fp-filter-none]"))
    if (!left.some((area) => area.contains(none))) none.hidden = true;
}

function createNone(field: HTMLInputElement, list: HTMLElement): HTMLElement {
  const things = field.dataset.fpFilterThings;
  const empty =
    field.dataset.fpFilterEmpty ||
    (things ? `No ${things} match “{term}”.` : "Nothing matches “{term}”.");
  const clearText = field.dataset.fpFilterClearText || "Clear the search";
  const [before = "", after] = empty.split("{term}");
  const p = document.createElement("p");
  p.dataset.fpFilterNone = "";
  p.hidden = true;
  p.append(before);
  if (after !== undefined) {
    const term = document.createElement("span");
    term.dataset.fpFilterTerm = "";
    p.append(term, after);
  }
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.fpFilterClear = "";
  button.textContent = clearText;
  p.append(" ", button);
  list.after(p);
  nones.set(list, p);
  return p;
}

/** Shows only what matches, and gives back what to tell someone who can't see it. */
function apply(field: HTMLInputElement): string {
  const list = listOf(field);
  if (!list) return "";
  watch(list);

  const search = field.value.trim();
  const searching = search !== "";
  const all = itemsOf(list);
  for (const item of all) show(item);
  // What the page's own CSS hides, such as for a choice beside the field, is not there to be found.
  const items = all.filter((item) => !item.hidden && getComputedStyle(item).display !== "none");
  const found = new Set(searching ? items.filter((item) => matches(search, wordsOf(item))) : items);
  for (const item of items) if (!found.has(item)) hide(item);
  group(list, all, found, searching);

  const shown = found.size;
  const area = around(field);
  const counter = area.querySelector<HTMLElement>("[data-fp-filter-count]");
  const wording = counter?.dataset.fpFilterCount || "{shown} of {all}";
  const count = wording.replace("{shown}", String(shown)).replace("{all}", String(items.length));
  write(counter, searching ? count : "");

  let message = area.querySelector<HTMLElement>("[data-fp-filter-none]") ?? nones.get(list) ?? null;
  if (!message && shown === 0 && searching) message = createNone(field, list);
  if (!message) return count;
  message.hidden = shown > 0 || !searching;
  write(message.querySelector("[data-fp-filter-term]"), search);
  // The message stands where the list was. The head of an empty table would only be in the way.
  show(list);
  if (!message.hidden && !list.contains(message)) hide(list);
  return shown || !searching ? count : (message.textContent ?? "").replace(/\s+/g, " ").trim();
}

/** Keeps the search in the address, so it can be shared and is there again after going back. */
function remember(field: HTMLInputElement): void {
  const key = field.dataset.fpFilterUrl;
  if (!key) return;
  const url = new URL(location.href);
  if (field.value.trim()) url.searchParams.set(key, field.value.trim());
  else url.searchParams.delete(key);
  if (url.href !== location.href) history.replaceState(history.state, "", url);
}

const resumed = new WeakSet<Element>();

/**
 * A field that has a search from the start: in the address, or put back by the browser. Its list can come later, and
 * the field can go before the list does.
 */
function resume(again = false): void {
  const all = fields();
  for (const field of all) {
    const list = listOf(field);
    const known = list && watched.has(list);
    if (again || !resumed.has(field)) {
      resumed.add(field);
      const key = field.dataset.fpFilterUrl;
      field.value ||= (key && new URLSearchParams(location.search).get(key)) || "";
    } else if (known) continue;
    // Without a value too: a framework may have drawn an empty field above a list that was still filtered.
    if (field.value || known) apply(field);
  }
  for (const list of watched.keys())
    if (!list.isConnected || !all.some((field) => listOf(field) === list)) release(list);
}

function clear(field: HTMLInputElement): void {
  // React keeps its own setter on the field, and takes a value set through that for one it knows already.
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(field, "");
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.focus();
}

/**
 * An `input[data-fp-filter="<id>"]` shows only the items in that element which hold every word in it. The items
 * are its children, the rows of a table, or each `[data-fp-filter-item]` in it.
 */
export function filter(): void {
  listen();
  let pause: ReturnType<typeof setTimeout> | undefined;
  document.addEventListener(
    "input",
    (event) => {
      const field = event.target as HTMLInputElement;
      if (!field.matches(FIELD)) return;
      const news = apply(field);
      // Not at every key: a screen reader would never get to the end.
      clearTimeout(pause);
      pause = setTimeout(() => {
        if (news) say(news);
        remember(field);
      }, PAUSE_MS);
    },
    true,
  );

  // It may be a choice that hides some of the items.
  document.addEventListener("change", (event) => {
    if ((event.target as Element).matches(FIELD)) return;
    for (const field of fields()) if (field.value) apply(field);
  });

  // The field is empty only after the event.
  document.addEventListener("reset", ({ target }) =>
    setTimeout(() => {
      for (const field of fields())
        if (field.form === target) {
          apply(field);
          remember(field);
        }
    }),
  );

  document.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest("[data-fp-filter-clear]");
      const field =
        button &&
        fields().find((f) => {
          const list = listOf(f);
          return around(f).contains(button) || (list && nones.get(list)?.contains(button));
        });
      if (field) clear(field);
    },
    true,
  );

  document.addEventListener("keydown", (event) => {
    const at = event.target as HTMLElement;
    if (event.defaultPrevented || event.isComposing) return;
    if (event.key === "Escape" && at.matches(FIELD) && (at as HTMLInputElement).value) {
      // Only the search is cleared. A dialog around it stays open.
      event.preventDefault();
      clear(at as HTMLInputElement);
    }
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    if (at.closest(TYPING)) return;
    const modal = document.querySelector("dialog:modal");
    const field = [
      ...document.querySelectorAll<HTMLInputElement>('input[type="search"][aria-keyshortcuts="/"]'),
    ].find((f) => f.checkVisibility() && (!modal || modal.contains(f)));
    if (!field) return;
    event.preventDefault();
    field.focus();
    field.select();
  });

  resume();
  addEventListener("pageshow", () => resume(true));
  observe((records) => {
    if (!records.some((r) => r.type === "childList")) return;
    if (watched.size > 0 || document.querySelector(FIELD)) resume();
  });
}
