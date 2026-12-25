import { matches } from "../matches.ts";
import { say } from "./say.ts";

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

/** The text of an item, without the code that a component in it brought along. */
function textOf(item: HTMLElement): string {
  let text = item.textContent;
  for (const { textContent } of item.querySelectorAll("script, style"))
    if (textContent) text = text.replace(textContent, () => "");
  return text;
}

const wordsOf = (item: HTMLElement): string =>
  [
    textOf(item),
    item.dataset.fpFilterWords,
    ...[...item.querySelectorAll("img")].map((img) => img.alt),
  ].join(" ");

/** Hides what holds only hidden items, and opens a closed one that holds a match. */
function group(list: Element, items: HTMLElement[], searching: boolean): void {
  const groups = new Map<HTMLElement, boolean>();
  for (const item of items)
    for (let at = item.parentElement; at && at !== list; at = at.parentElement)
      groups.set(at, groups.get(at) || !item.hidden);
  for (const [at, matches] of groups) {
    at.hidden = !matches;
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

const watched = new WeakSet<Element>();
/** What this hid. What the page hides itself stays hidden. */
const ours = new WeakSet<Element>();

/** Shows only what matches, and gives back what to tell someone who can't see it. */
function apply(field: HTMLInputElement): string {
  const list = document.getElementById(field.dataset.fpFilter ?? "");
  if (!list) return "";
  if (!watched.has(list)) {
    watched.add(list);
    // A framework may have drawn the field again since, so it is looked up each time.
    new MutationObserver(() => {
      const now = fields().find((f) => f.dataset.fpFilter === list.id);
      if (now) apply(now);
    }).observe(list, { childList: true, subtree: true, characterData: true });
  }

  const search = field.value.trim();
  const searching = search !== "";
  const all = itemsOf(list);
  for (const item of all) if (ours.delete(item)) item.hidden = false;
  // What the page's own CSS hides, such as for a choice beside the field, is not there to be found.
  const items = all.filter((item) => !item.hidden && getComputedStyle(item).display !== "none");
  for (const item of searching ? items : [])
    if (!matches(search, wordsOf(item))) {
      item.hidden = true;
      ours.add(item);
    }
  group(list, items, searching);

  const shown = items.filter((item) => !item.hidden).length;
  const area = around(field);
  const counter = area.querySelector<HTMLElement>("[data-fp-filter-count]");
  const wording = counter?.dataset.fpFilterCount || "{shown} of {all}";
  const count = wording.replace("{shown}", String(shown)).replace("{all}", String(items.length));
  write(counter, searching ? count : "");

  const message = area.querySelector<HTMLElement>("[data-fp-filter-none]");
  if (!message) return count;
  message.hidden = shown > 0 || !searching;
  write(message.querySelector("[data-fp-filter-term]"), field.value.trim());
  // The message stands where the list was. The head of an empty table would only be in the way.
  if (!list.contains(message)) list.hidden = !message.hidden;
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

/** A field that has a search from the start: in the address, or put back by the browser. */
function resume(again = false): void {
  for (const field of fields()) {
    if (resumed.has(field) && !again) continue;
    resumed.add(field);
    const key = field.dataset.fpFilterUrl;
    field.value ||= (key && new URLSearchParams(location.search).get(key)) || "";
    const list = document.getElementById(field.dataset.fpFilter ?? "");
    // Without a value too: a framework may have drawn an empty field above a list that was still filtered.
    if (field.value || (list && watched.has(list))) apply(field);
  }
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

  document.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest("[data-fp-filter-clear]");
      const field = button && fields().find((f) => around(f).contains(button));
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
  new MutationObserver(() => resume()).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}
