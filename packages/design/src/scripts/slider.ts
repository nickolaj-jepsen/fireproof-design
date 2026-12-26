import { observe, touches } from "./observe.ts";

const OUTPUT = "output[data-fp-slider]";

const decimals = (step: string): number => step.split(".")[1]?.length ?? 0;

function write(output: HTMLOutputElement): void {
  const input = document.getElementById(output.htmlFor.value);
  if (!(input instanceof HTMLInputElement)) return;
  const text = input.valueAsNumber.toFixed(decimals(input.step)) + output.dataset.fpSlider;
  if (output.textContent !== text) output.textContent = text;
  if (input.ariaValueText !== text) input.ariaValueText = text;
}

const writeAll = (): void => {
  for (const output of document.querySelectorAll<HTMLOutputElement>(OUTPUT)) write(output);
};

/** An `output[data-fp-slider="<unit>"]` shows the value of the slider in its `for`, with that unit after it. */
export function slider(): void {
  document.addEventListener(
    "input",
    (event) => {
      const { id, type } = event.target as HTMLInputElement;
      if (type !== "range") return;
      for (const output of document.querySelectorAll<HTMLOutputElement>(OUTPUT))
        if (output.htmlFor.value === id) write(output);
    },
    true,
  );
  // The values are back at their start only after the event.
  document.addEventListener("reset", () => setTimeout(writeAll));
  // The browser puts back what was set before a reload.
  writeAll();
  addEventListener("pageshow", writeAll);
  // A framework writes the text for the value it knows, which is the one from the start.
  observe(
    (records) => {
      if (touches(records, `${OUTPUT}, input[type="range"]`)) writeAll();
    },
    { characterData: true, attributes: ["min", "max", "step"] },
  );
}
