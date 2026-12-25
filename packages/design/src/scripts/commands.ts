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

/**
 * A dialog gives the focus back to what opened it. When that was an item in a menu, the menu has closed, and the
 * focus would be nowhere. It goes to the button of the menu.
 */
function giveBack(): void {
  const openers = new WeakMap<Element, HTMLElement>();
  document.addEventListener("click", (event) => {
    const item = (event.target as Element).closest('[popover] button[command="show-modal"]');
    const menu = item?.closest("[popover]");
    const dialog = document.getElementById(item?.getAttribute("commandfor") ?? "");
    if (!menu || !dialog) return;
    const id = CSS.escape(menu.id);
    const opener = [
      ...document.querySelectorAll<HTMLElement>(`[popovertarget="${id}"], [commandfor="${id}"]`),
    ].find((button) => !menu.contains(button));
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
 * Runs `commandfor` and `command` on a dialog or popover in browsers that do not know them yet, and looks after
 * the focus when a menu opens a dialog.
 */
export function commands(): void {
  giveBack();
  if ("commandForElement" in HTMLButtonElement.prototype) return;
  document.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>("button[commandfor]");
    if (!button || button.disabled || event.defaultPrevented) return;
    const target = document.getElementById(button.getAttribute("commandfor") ?? "");
    if (target)
      run(button.getAttribute("command"), target, button.getAttribute("value") ?? undefined);
  });
}
