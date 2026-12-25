import { named } from "./hash.ts";

interface Pair {
  tab: HTMLAnchorElement;
  panel: HTMLElement;
}

/** The tabs in a list, each with the panel its link goes to. */
const pairs = (list: Element): Pair[] =>
  [...list.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].flatMap((tab) => {
    const panel = named(tab.hash);
    return panel ? [{ tab, panel }] : [];
  });

/** Shows the panel of one tab and hides the others, which the browser's own search can still look through. */
function choose(list: Element, chosen: HTMLElement): void {
  for (const { tab, panel } of pairs(list)) {
    const on = tab === chosen || panel === chosen;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    // A panel that is `until-found` can still be reached by the Tab key.
    panel.tabIndex = on ? 0 : -1;
    if (!on) {
      panel.setAttribute("hidden", "until-found");
      panel.setAttribute("aria-hidden", "true");
    } else {
      panel.removeAttribute("hidden");
      panel.removeAttribute("aria-hidden");
      const row = list.getBoundingClientRect();
      const { left, right } = tab.getBoundingClientRect();
      if (left < row.left) list.scrollLeft += left - row.left;
      else if (right > row.right) list.scrollLeft += right - row.right;
    }
  }
}

/** Turns the links and sections into tabs and panels. Safe to run again when a framework adds or removes some. */
function prepare(root: Element): void {
  const list = root.firstElementChild;
  const all = list ? pairs(list) : [];
  const [first] = all;
  if (!list || !first) return;
  const ready = all.every(({ tab }) => tab.role === "tab");
  if (ready && all.some(({ panel }) => !panel.hidden)) return;

  list.setAttribute("role", "tablist");
  for (const { tab, panel } of all) {
    if (tab.parentElement !== list) tab.parentElement?.setAttribute("role", "presentation");
    tab.id ||= `${panel.id}-tab`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
  }
  // Not `:target`: while the page is still loading, nothing is that yet.
  const goal = named(location.hash);
  const asked = all.find(({ panel }) => panel.contains(goal));
  const before = all.find(({ tab }) => tab.ariaSelected === "true");
  choose(list, (before ?? asked ?? first).tab);
  // The browser went to it before the panels above it were hidden.
  if (!before && asked) goal?.scrollIntoView();
}

/**
 * Puts the tab the reader chose in the address when `data-fp-tabs="url"` asks for it, and also when the address
 * names another tab of the same list, which would no longer be true.
 */
function remember(list: Element, tab: HTMLAnchorElement): void {
  const asked = list.parentElement?.getAttribute("data-fp-tabs") === "url";
  const goal = named(location.hash);
  if (asked || pairs(list).some(({ panel }) => panel.contains(goal)))
    history.replaceState(history.state, "", tab.hash);
}

/** The list of a tab or a panel, once it has been prepared. */
const listOf = (element: Element | null): Element | null | undefined =>
  element?.closest("[data-fp-tabs]")?.querySelector(":scope > [role=tablist]");

/**
 * Turns `[data-fp-tabs]` into tabs. Without script its panels stand under each other. A tab opens as soon as it
 * has the focus, as the ARIA practices guide says for panels that are already in the page.
 */
export function tabs(): void {
  const prepareAll = (): void => {
    for (const root of document.querySelectorAll("[data-fp-tabs]")) prepare(root);
  };
  prepareAll();
  new MutationObserver(prepareAll).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });

  document.addEventListener(
    "click",
    (event) => {
      // With a key held down the browser opens the link somewhere else.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const tab = (event.target as Element).closest<HTMLAnchorElement>("[data-fp-tabs] [role=tab]");
      const list = listOf(tab);
      if (!tab || !list) return;
      event.preventDefault();
      choose(list, tab);
      remember(list, tab);
    },
    true,
  );

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const tab = (event.target as Element).closest<HTMLAnchorElement>("[data-fp-tabs] [role=tab]");
    const list = listOf(tab);
    if (!tab || !list) return;
    const all = pairs(list).map((p) => p.tab);
    const at = all.findIndex((t) => t === tab);
    const step = tab.matches(":dir(rtl)") ? -1 : 1;
    const next = {
      ArrowRight: all.at((at + step) % all.length),
      ArrowLeft: all.at((at - step) % all.length),
      Home: all[0],
      End: all.at(-1),
      " ": tab,
    }[event.key];
    if (!next) return;
    event.preventDefault();
    next.focus();
    choose(list, next);
    remember(list, next);
  });

  /** Opens the panel around something. */
  const open = (element: Element | null): void => {
    const panel = element?.closest<HTMLElement>("[data-fp-tabs] > [role=tabpanel][hidden]");
    const list = listOf(panel ?? null);
    if (panel && list) choose(list, panel);
  };
  // The browser's search, or a link, found something in a panel that is hidden.
  document.addEventListener("beforematch", (event) => open(event.target as Element));
  // Browsers without `until-found` don't get into the panel by themselves.
  addEventListener("hashchange", () => {
    const target = document.querySelector(":target");
    if (!target?.closest("[role=tabpanel][hidden]")) return;
    open(target);
    target.scrollIntoView();
  });
}
