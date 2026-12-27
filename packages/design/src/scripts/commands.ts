import { named } from "./hash.ts";

/** What a button's `command` does to the element its `commandfor` names. */
function run(command: string | null, target: HTMLElement, value: string | undefined): void {
  if (target instanceof HTMLDialogElement) {
    if (command === "show-modal" && !target.open) target.showModal();
    if (command === "close" && target.open) target.close(value);
    if (command === "request-close" && target.open) {
      // It asks the page first, through a `cancel` event that can be stopped.
      if (target.dispatchEvent(new Event("cancel", { cancelable: true }))) target.close(value);
    }
  }
  if (target.popover) {
    if (command === "show-popover") target.showPopover();
    if (command === "hide-popover") target.hidePopover();
    if (command === "toggle-popover") target.togglePopover();
  }
}

/** The button that was used last for each menu and popover. */
const used = new WeakMap<Element, Element>();

/** A page can have 2 buttons for one popover, such as one for wide windows and one for phones. */
function rememberOpener(): void {
  document.addEventListener(
    "click",
    (event) => {
      const button = (event.target as Element).closest("[popovertarget], [commandfor]");
      const id = button?.getAttribute("popovertarget") ?? button?.getAttribute("commandfor");
      const popover = id && document.getElementById(id);
      if (button && popover) used.set(popover, button);
    },
    true,
  );
}

/** The button that opened a menu or a popover, or the first one that can. */
function openerOf(popover: Element): HTMLElement | undefined {
  const id = CSS.escape(popover.id);
  const buttons = [
    ...document.querySelectorAll<HTMLElement>(`[popovertarget="${id}"], [commandfor="${id}"]`),
  ].filter((button) => !popover.contains(button));
  return buttons.find((button) => button === used.get(popover)) ?? buttons[0];
}

/** A menu or a popover unrolls from the corner by its button. That is another one when there was no room under it. */
function unrollFromButton(): void {
  document.addEventListener(
    "beforetoggle",
    ({ target, newState }) => {
      if (newState !== "open" || !(target as Element).matches(".fp-menu, .fp-popover")) return;
      const popover = target as HTMLElement;
      // It has its place by then, and has not been drawn yet.
      requestAnimationFrame(() => {
        const button = openerOf(popover)?.getBoundingClientRect();
        if (!button) return;
        const { top, left, right } = popover.getBoundingClientRect();
        const end = Math.abs(right - button.right) < Math.abs(left - button.left);
        popover.dataset.fpFrom = `${top < button.top ? "bottom" : "top"} ${end ? "right" : "left"}`;
      });
    },
    true,
  );
}

/**
 * What a click gave the focus to. A click on words gives it to the table, the dialog or the page around them, which
 * nobody chose. With Tab they did, and then the browser shows it.
 */
let clicked: Element | undefined;

/** Whether nothing was chosen: the focus is on the page, or a click gave it to something around this. */
const isNowhere = (focused: Element | null, inner: Element): boolean =>
  !!focused?.contains(inner) && (focused === document.body || focused === clicked);

/** A menu or a popover closes when the focus leaves it. It would otherwise stay open on top of what has the focus now. */
function closeBehind(): void {
  document.addEventListener("focusin", (event) => {
    const at = event.target as Element;
    clicked = at.matches(":focus-visible") ? undefined : at;
    const open = document.querySelectorAll<HTMLElement>(":is(.fp-menu, .fp-popover):popover-open");
    for (const popover of open)
      if (!popover.contains(at) && !openerOf(popover)?.contains(at) && !isNowhere(at, popover))
        popover.hidePopover();
  });
}

/**
 * A click beside a menu or a popover closes it. When the click gave the focus to nothing, the reader goes on from the
 * button, and not from the start of the page.
 */
function returnFocus(): void {
  document.addEventListener(
    "toggle",
    ({ target, newState }) => {
      if (newState !== "closed" || !(target as Element).matches(".fp-menu, .fp-popover")) return;
      const opener = openerOf(target as Element);
      if (!opener || document.querySelector(":popover-open")) return;
      if (isNowhere(document.activeElement, opener)) opener.focus({ preventScroll: true });
    },
    true,
  );
}

/** Whether a click on a link leaves this window as it is: it opens another one or an app, or saves a file. */
const stays = (link: HTMLAnchorElement, event: MouseEvent): boolean =>
  event.ctrlKey ||
  event.metaKey ||
  event.shiftKey ||
  event.altKey ||
  link.hasAttribute("download") ||
  !link.protocol.startsWith("http") ||
  !["", "_self"].includes(link.target);

/** Whether a link only changes what is in the dialog, as a tab does and the large view of a gallery. */
function within(link: HTMLAnchorElement): boolean {
  if (link.hasAttribute("data-fp-gallery-expand")) return true;
  const target = link.getAttribute("href")?.startsWith("#") ? named(link.hash) : null;
  return !!target && !!link.closest("dialog")?.contains(target);
}

/**
 * Choosing an item closes the menu, and a link closes the dialog it is in. The menu closes before anything else
 * happens: the focus is then where a dialog that the item opens gives it back to.
 */
function closeChosen(): void {
  document.addEventListener(
    "click",
    (event) => {
      const at = event.target as Element;
      const item = at.closest(".fp-menu:popover-open .fp-menu-item");
      if (item && item.ariaDisabled !== "true")
        item.closest<HTMLElement>(".fp-menu")?.hidePopover();
      // The link of a router stays on the page, and a dialog left open there blocks all of the next one. One that the
      // page's own state holds is up to the page: it may go back when it closes, and that would stop the link.
      const link = at.closest<HTMLAnchorElement>(".fp-dialog:modal:not([data-fp-held]) a[href]");
      if (link && !stays(link, event) && !within(link)) link.closest("dialog")?.close();
    },
    true,
  );
}

/** In some browsers, closing a dialog with Escape gives the answer of the last time once more. */
function forget(): void {
  document.addEventListener(
    "beforetoggle",
    ({ target, newState }) => {
      if (target instanceof HTMLDialogElement && newState === "open") target.returnValue = "";
    },
    true,
  );
}

/**
 * A framework can move an open dialog, or hide the page around it. It is then in the way without being seen, or stands
 * open in the middle of the page.
 */
function closeStray(): void {
  const open = new Set<HTMLDialogElement>();
  const look = new MutationObserver(() =>
    // A component that opens it again itself goes first.
    queueMicrotask(() => {
      for (const dialog of open)
        if (dialog.open && !(dialog.matches(":modal") && dialog.checkVisibility())) dialog.close();
    }),
  );
  document.addEventListener(
    "toggle",
    ({ target }) => {
      if (!(target instanceof HTMLDialogElement)) return;
      if (target.matches(":is(.fp-dialog, [data-fp-gallery-view]):modal")) open.add(target);
      else open.delete(target);
      for (const dialog of open) if (!dialog.isConnected) open.delete(dialog);
      look.disconnect();
      if (open.size)
        look.observe(document, { childList: true, subtree: true, attributeFilter: ["style"] });
    },
    true,
  );
}

/**
 * Runs `commandfor` and `command` on a dialog or popover in browsers that do not know them yet. Closes a menu or a
 * popover when the focus leaves it, and looks after the focus when a menu opens a dialog.
 */
export function commands(): void {
  closeChosen();
  forget();
  rememberOpener();
  unrollFromButton();
  closeBehind();
  returnFocus();
  closeStray();
  // `close` and `request-close` without `commandfor` close the nearest enclosing dialog.
  document.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(
      'button:is([command="close"], [command="request-close"]):not([commandfor])',
    );
    if (!button || button.disabled || event.defaultPrevented) return;
    const dialog = button.closest("dialog");
    if (dialog)
      run(button.getAttribute("command"), dialog, button.getAttribute("value") ?? undefined);
  });
  if ("commandForElement" in HTMLButtonElement.prototype) return;
  document.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>("button[commandfor]");
    if (!button || button.disabled || event.defaultPrevented) return;
    const target = document.getElementById(button.getAttribute("commandfor") ?? "");
    if (target)
      run(button.getAttribute("command"), target, button.getAttribute("value") ?? undefined);
  });
}
