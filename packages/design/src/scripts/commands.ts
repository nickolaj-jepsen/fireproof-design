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

/**
 * A dialog gives the focus back to what opened it. When that was an item in a menu, the menu has closed, and the
 * focus would be nowhere. It goes to the button of the menu.
 */
function giveBack(): void {
  const openers = new WeakMap<Element, HTMLElement>();
  document.addEventListener("click", (event) => {
    const item = (event.target as Element).closest('[popover] button[command="show-modal"]');
    const menu = item?.closest("[popover]");
    if (!item || !menu) return;
    const dialog = document.getElementById(item.getAttribute("commandfor") ?? "");
    if (!dialog) return;
    const opener = openerOf(menu);
    if (opener) openers.set(dialog, opener);
  });
  // It doesn't bubble.
  document.addEventListener(
    "close",
    ({ target }) => {
      const opener = openers.get(target as Element);
      openers.delete(target as Element);
      // The browser may still have it on something that is gone from the screen.
      const at = document.activeElement;
      if (!at || at === document.body || !at.checkVisibility()) opener?.focus();
    },
    { capture: true },
  );
}

/**
 * Runs `commandfor` and `command` on a dialog or popover in browsers that do not know them yet. Closes a menu when
 * the focus leaves it, and looks after the focus when a menu opens a dialog.
 */
export function commands(): void {
  giveBack();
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
