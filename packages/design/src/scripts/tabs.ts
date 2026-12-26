import { named } from "./hash.ts";
import { observe, touches } from "./observe.ts";

interface Pair {
  tab: HTMLAnchorElement;
  panel: HTMLElement;
}

const cloneChildren = (from: Element | null): Node[] =>
  from ? [...from.childNodes].map((node) => node.cloneNode(true)) : [];

const sameChildren = (a: Element, b: Element | null): boolean => {
  if (!b) return a.childNodes.length === 0;
  if (a.childNodes.length !== b.childNodes.length) return false;
  return [...a.childNodes].every((node, i) => node.isEqualNode(b.childNodes[i] ?? null));
};

const listOf = (root: Element): HTMLElement | null =>
  root.querySelector<HTMLElement>(":scope > .fp-tabs-list");

const panelsOf = (root: Element): HTMLElement[] =>
  [...root.children].filter((e): e is HTMLElement => e.matches(".fp-tabs-panel[id]"));

const tabsOf = (list: Element): HTMLAnchorElement[] => [
  ...list.querySelectorAll<HTMLAnchorElement>(':scope > a[role="tab"]'),
];

/** The tabs in a root, paired with their panels by index. */
function pairs(root: Element): Pair[] {
  const list = listOf(root);
  if (!list) return [];
  const allTabs = tabsOf(list);
  const allPanels = panelsOf(root);
  return allPanels.flatMap((panel, i) => {
    const tab = allTabs[i];
    return tab ? [{ tab, panel }] : [];
  });
}

/** Shows the panel of one tab and hides the others, which the browser's own search can still look through. */
function choose(root: Element, list: HTMLElement, chosen: HTMLElement): void {
  for (const { tab, panel } of pairs(root)) {
    const on = tab === chosen || panel === chosen;
    const selected = String(on);
    if (tab.getAttribute("aria-selected") !== selected) tab.setAttribute("aria-selected", selected);
    const index = on ? 0 : -1;
    if (tab.tabIndex !== index) tab.tabIndex = index;
    // A panel that is `until-found` can still be reached by the Tab key.
    if (panel.tabIndex !== index) panel.tabIndex = index;
    if (!on) {
      if (panel.getAttribute("hidden") !== "until-found")
        panel.setAttribute("hidden", "until-found");
      if (panel.getAttribute("aria-hidden") !== "true") panel.setAttribute("aria-hidden", "true");
    } else {
      if (panel.hasAttribute("hidden")) panel.removeAttribute("hidden");
      if (panel.hasAttribute("aria-hidden")) panel.removeAttribute("aria-hidden");
      const row = list.getBoundingClientRect();
      const { left, right } = tab.getBoundingClientRect();
      if (left < row.left) list.scrollLeft += left - row.left;
      else if (right > row.right) list.scrollLeft += right - row.right;
    }
  }
}

/** Keeps the tablist in sync with the direct panel children. Safe to run again on any mutation. */
function prepare(root: Element): void {
  const list = listOf(root);
  const panels = panelsOf(root);
  const [first] = panels;
  if (!list || !first) return;

  if (list.getAttribute("role") !== "tablist") list.setAttribute("role", "tablist");
  if (!list.hasAttribute("aria-label") && !list.hasAttribute("aria-labelledby")) {
    const label = root.getAttribute("aria-label");
    const labelledBy = root.getAttribute("aria-labelledby");
    if (label) list.setAttribute("aria-label", label);
    else if (labelledBy) list.setAttribute("aria-labelledby", labelledBy);
  }

  const currentTabs = tabsOf(list);
  const needsRebuild =
    currentTabs.length !== panels.length ||
    panels.some((panel, i) => {
      const tab = currentTabs[i];
      const title = panel.querySelector(":scope > .fp-tabs-title");
      return (
        !tab ||
        tab.getAttribute("href") !== `#${panel.id}` ||
        tab.id !== `${panel.id}-tab` ||
        tab.getAttribute("aria-controls") !== panel.id ||
        !sameChildren(tab, title)
      );
    });

  const beforeId = currentTabs
    .find((tab) => tab.getAttribute("aria-selected") === "true")
    ?.getAttribute("aria-controls");
  const focusedId =
    document.activeElement instanceof HTMLAnchorElement && list.contains(document.activeElement)
      ? document.activeElement.getAttribute("aria-controls")
      : undefined;

  if (needsRebuild) {
    const nextTabs = panels.map((panel) => {
      const tab = document.createElement("a");
      tab.id = `${panel.id}-tab`;
      tab.setAttribute("role", "tab");
      tab.setAttribute("href", `#${panel.id}`);
      tab.setAttribute("aria-controls", panel.id);
      tab.append(...cloneChildren(panel.querySelector(":scope > .fp-tabs-title")));
      return tab;
    });
    list.replaceChildren(...nextTabs);
    if (focusedId)
      list.querySelector<HTMLAnchorElement>(`[aria-controls="${CSS.escape(focusedId)}"]`)?.focus();
  }

  for (const panel of panels) {
    if (panel.getAttribute("role") !== "tabpanel") panel.setAttribute("role", "tabpanel");
    const tabId = `${panel.id}-tab`;
    if (panel.getAttribute("aria-labelledby") !== tabId)
      panel.setAttribute("aria-labelledby", tabId);
  }

  const held = root.hasAttribute("data-fp-value");
  let chosen: HTMLElement | undefined;
  let fromHash = false;
  let goal: Element | null = null;
  if (held) {
    const wanted = root.getAttribute("data-fp-value") ?? "";
    chosen = panels.find((panel) => panel.id === wanted) ?? first;
  } else {
    const previous = beforeId ? panels.find((panel) => panel.id === beforeId) : undefined;
    // Not `:target`: while the page is still loading, nothing is that yet.
    goal = named(location.hash);
    const asked = panels.find((panel) => panel.contains(goal));
    chosen = previous ?? asked ?? first;
    fromHash = !previous && !!asked;
  }

  const needsChoose =
    needsRebuild ||
    panels.some((panel, i) => {
      const on = panel === chosen;
      const tab = tabsOf(list)[i];
      return tab?.getAttribute("aria-selected") !== String(on) || panel.hidden !== !on;
    });
  if (needsChoose && chosen) choose(root, list, chosen);
  // The browser went to it before the panels above it were hidden.
  if (fromHash && goal) goal.scrollIntoView();
}

/**
 * Puts the tab the reader chose in the address when `data-fp-tabs="url"` asks for it, and also when the address
 * names another tab of the same list, which would no longer be true.
 */
function remember(root: Element, tab: HTMLAnchorElement): void {
  const asked = root.getAttribute("data-fp-tabs") === "url";
  const goal = named(location.hash);
  if (asked || panelsOf(root).some((panel) => panel.contains(goal)))
    history.replaceState(history.state, "", tab.hash);
}

/**
 * Turns `[data-fp-tabs]` into tabs. Without script its panels stand under each other. A tab opens as soon as it
 * has the focus, as the ARIA practices guide says for panels that are already in the page.
 */
export function tabs(): void {
  const prepareAll = (): void => {
    for (const root of document.querySelectorAll("[data-fp-tabs]")) prepare(root);
  };
  prepareAll();
  observe(
    (records) => {
      if (touches(records, "[data-fp-tabs]")) prepareAll();
    },
    { characterData: true, attributes: ["data-fp-value"] },
  );

  document.addEventListener(
    "fp-sync",
    (event) => {
      const root = (event.target as Element).closest("[data-fp-tabs]");
      if (root) prepare(root);
    },
    true,
  );

  document.addEventListener(
    "click",
    (event) => {
      // With a key held down the browser opens the link somewhere else.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const tab = (event.target as Element).closest<HTMLAnchorElement>("[data-fp-tabs] [role=tab]");
      const root = tab?.closest("[data-fp-tabs]");
      const list = root && listOf(root);
      if (!tab || !root || !list) return;
      event.preventDefault();
      const pair = pairs(root).find((p) => p.tab === tab);
      if (!pair) return;
      if (root.hasAttribute("data-fp-value")) {
        tab.focus();
        root.dispatchEvent(new CustomEvent("fp-tab", { bubbles: true, detail: pair.panel.id }));
        return;
      }
      choose(root, list, tab);
      remember(root, tab);
    },
    true,
  );

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const tab = (event.target as Element).closest<HTMLAnchorElement>("[data-fp-tabs] [role=tab]");
    const root = tab?.closest("[data-fp-tabs]");
    const list = root && listOf(root);
    if (!tab || !root || !list) return;
    const all = pairs(root);
    const at = all.findIndex((p) => p.tab === tab);
    const step = tab.matches(":dir(rtl)") ? -1 : 1;
    const next = {
      ArrowRight: all.at((at + step) % all.length),
      ArrowLeft: all.at((at - step) % all.length),
      Home: all[0],
      End: all.at(-1),
      " ": all[at],
    }[event.key];
    if (!next) return;
    event.preventDefault();
    next.tab.focus();
    if (root.hasAttribute("data-fp-value")) {
      root.dispatchEvent(new CustomEvent("fp-tab", { bubbles: true, detail: next.panel.id }));
      return;
    }
    choose(root, list, next.tab);
    remember(root, next.tab);
  });

  /** Opens the panel around something. */
  const open = (element: Element | null): void => {
    const panel = element?.closest<HTMLElement>("[data-fp-tabs] > [role=tabpanel][hidden]");
    const root = panel?.parentElement;
    const list = root && listOf(root);
    if (panel && root && list && !root.hasAttribute("data-fp-value")) choose(root, list, panel);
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
