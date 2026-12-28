import { hexOf } from "../hex.ts";
import { observe, touches } from "./observe.ts";

const ROOT = "[data-fp-color]";
const SWATCH = 'input[type="color"]';

const partsOf = (root: Element) => ({
  swatch: root.querySelector<HTMLInputElement>(SWATCH),
  field: root.querySelector<HTMLInputElement>(`input:not(${SWATCH})`),
});

/** Gives the swatch the color in the field. One that is only half typed leaves it as it was. */
function show(root: Element): void {
  const { swatch, field } = partsOf(root);
  const hex = hexOf(field?.value);
  if (swatch && hex && hexOf(swatch.value) !== hex) swatch.value = hex;
}

function write(field: HTMLInputElement, hex: string): void {
  if (field.value === hex) return;
  // React keeps its own setter on the field, and takes a value set through that for one it knows already.
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(field, hex);
}

const showAll = (): void => {
  for (const root of document.querySelectorAll(ROOT)) show(root);
};

/** In a `[data-fp-color]`, the field with the code and the swatch follow each other. */
export function color(): void {
  // Before the listeners of the page, so that they find the code as it will be sent.
  const follow = (event: Event): void => {
    const root = (event.target as Element).closest?.(ROOT);
    if (!root) return;
    const { swatch, field } = partsOf(root);
    if (!field) return;
    if (swatch && event.target === swatch) {
      write(field, swatch.value.toUpperCase());
      field.dispatchEvent(new Event(event.type, { bubbles: true }));
    } else if (event.target === field) {
      show(root);
      const hex = event.type === "change" && hexOf(field.value);
      if (hex) write(field, hex);
    }
  };
  document.addEventListener("input", follow, true);
  document.addEventListener("change", follow, true);
  // The values are back at their start only after the event.
  document.addEventListener("reset", () => setTimeout(showAll));
  // The browser puts back what was typed before a reload.
  showAll();
  addEventListener("pageshow", showAll);
  observe((records) => {
    if (touches(records, ROOT)) showAll();
  });
}
