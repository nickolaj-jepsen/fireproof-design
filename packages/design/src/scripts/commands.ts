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

/** The button that opens a menu. */
function openerOf(menu: Element): HTMLElement | undefined {
  const id = CSS.escape(menu.id);
  return [
    ...document.querySelectorAll<HTMLElement>(`[popovertarget="${id}"], [commandfor="${id}"]`),
  ].find((button) => !menu.contains(button));
}

/** A menu closes when the focus leaves it. It would otherwise stay open on top of what has the focus now. */
function closeBehind(): void {
  document.addEventListener("focusin", (event) => {
    const at = event.target as Element;
    for (const menu of document.querySelectorAll<HTMLElement>(".fp-menu:popover-open"))
      if (!menu.contains(at) && !openerOf(menu)?.contains(at)) menu.hidePopover();
  });
}

/** Whether a click on a link leaves this window as it is: it opens another one, or saves a file. */
const stays = (link: HTMLAnchorElement, event: MouseEvent): boolean =>
  event.ctrlKey ||
  event.metaKey ||
  event.shiftKey ||
  event.altKey ||
  link.hasAttribute("download") ||
  !["", "_self"].includes(link.target);

/** Whether a link only changes what is in the dialog, as a tab does and the large view of a gallery. */
function within(link: HTMLAnchorElement): boolean {
  if (link.hasAttribute("data-fp-gallery-expand")) return true;
  const href = link.getAttribute("href") ?? "";
  const target = href.startsWith("#") && document.getElementById(decodeURIComponent(href.slice(1)));
  return !!target && !!link.closest("dialog")?.contains(target);
}

/**
 * Choosing an item closes the menu, and a link closes the dialog it is in. The link of a router stays on the page, and a
 * dialog left open there blocks all of the next one. They close before anything else happens: the focus is then where a
 * dialog that the item opens gives it back to.
 */
function closeChosen(): void {
  document.addEventListener(
    "click",
    (event) => {
      const at = event.target as Element;
      const item = at.closest(".fp-menu:popover-open .fp-menu-item");
      if (item && item.ariaDisabled !== "true")
        item.closest<HTMLElement>(".fp-menu")?.hidePopover();
      const link = at.closest<HTMLAnchorElement>(".fp-dialog:modal a[href]");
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
 * Runs `commandfor` and `command` on a dialog or popover in browsers that do not know them yet. Closes a menu when
 * the focus leaves it, and looks after the focus when a menu opens a dialog.
 */
export function commands(): void {
  closeChosen();
  forget();
  closeBehind();
  if ("commandForElement" in HTMLButtonElement.prototype) return;
  document.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>("button[commandfor]");
    if (!button || button.disabled || event.defaultPrevented) return;
    const target = document.getElementById(button.getAttribute("commandfor") ?? "");
    if (target)
      run(button.getAttribute("command"), target, button.getAttribute("value") ?? undefined);
  });
}
