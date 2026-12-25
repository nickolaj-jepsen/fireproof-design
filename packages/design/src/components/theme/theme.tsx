import type { ComponentProps } from "react";
import { Segmented, SegmentedOption } from "../segmented/segmented.tsx";

export interface ThemePickerProps extends ComponentProps<"fieldset"> {
  /** The question, for a screen reader. */
  label?: string;
  /** The words for the three choices, in another language or as a shorter text. */
  system?: string;
  light?: string;
  dark?: string;
  /** The name of the radios. Set it when there are two pickers on a page. */
  name?: string;
}

/** Lets the reader choose the theme. It needs `<Scripts />`, and `themeInit` in the head of the page. */
export function ThemePicker({
  label = "Theme",
  system = "System",
  light = "Light",
  dark = "Dark",
  name = "fp-theme",
  ...rest
}: ThemePickerProps) {
  return (
    <fieldset {...rest} data-fp-theme="" data-fp-script="">
      <legend className="fp-visually-hidden">{label}</legend>
      <Segmented variant="underline">
        <SegmentedOption name={name} value="system" defaultChecked>
          {system}
        </SegmentedOption>
        <SegmentedOption name={name} value="light">
          {light}
        </SegmentedOption>
        <SegmentedOption name={name} value="dark">
          {dark}
        </SegmentedOption>
      </Segmented>
    </fieldset>
  );
}
