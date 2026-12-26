import type { HTMLAttributes } from "react";
import { ThemeScript } from "../../scripts/react/theme.tsx";
import { Segmented } from "../segmented/segmented.tsx";

export interface ThemePickerProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "children" | "defaultValue" | "onChange"
> {
  /** The words for the 3 choices, in another language or as a shorter text. */
  system?: string;
  light?: string;
  dark?: string;
  /** The name of the radios. Set it when there are 2 pickers on a page. */
  name?: string;
}

/** Lets the reader choose the theme. It needs `themeInit` in the head of the page. */
export function ThemePicker({
  system = "System",
  light = "Light",
  dark = "Dark",
  name = "fp-theme",
  ...rest
}: ThemePickerProps) {
  return (
    <>
      <ThemeScript />
      <Segmented
        variant="underline"
        aria-label="Theme"
        {...rest}
        name={name}
        options={[
          { value: "system", label: system },
          { value: "light", label: light },
          { value: "dark", label: dark },
        ]}
        data-fp-theme=""
        data-fp-script=""
      />
    </>
  );
}
