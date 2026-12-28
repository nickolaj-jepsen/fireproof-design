import type { ComponentProps } from "react";
import { type Labelled, useField } from "../../control.tsx";
import { HEX, hexOf } from "../../hex.ts";
import { cx, unless, type Value } from "../../lib.ts";
import { ColorScript } from "../../scripts/react/color.tsx";
import input from "../input/input.module.css";
import styles from "./color.module.css";

export type ColorInputProps = Omit<ComponentProps<"input">, "type" | "value" | "defaultValue"> &
  Labelled &
  Value<string> & {
    /** `underline` on reading pages with few controls. */
    variant?: "frame" | "underline";
    /** What the swatch is called. "Pick" and the label unless set, when that is only text. */
    pickLabel?: string;
  };

/** A color as a hex code, typed or picked. */
export function ColorInput({ variant, pickLabel, onValueChange, ...props }: ColorInputProps) {
  const what = typeof props.label === "string" ? props.label : props["aria-label"];
  const { control, look, around } = useField(props);
  const { value, defaultValue, disabled, readOnly } = control;
  const held = value !== undefined;
  return around(
    <span
      className={cx(styles.root, look.className)}
      style={look.style}
      data-fp-color={held ? undefined : ""}
    >
      <input
        type="color"
        className={styles.swatch}
        aria-label={pickLabel ?? (what ? `Pick ${what}` : "Pick a color")}
        disabled={disabled || readOnly}
        data-fp-script=""
        {...(held
          ? {
              value: hexOf(value) ?? "#000000",
              onChange: (event) => onValueChange?.(event.currentTarget.value.toUpperCase()),
            }
          : { defaultValue: hexOf(defaultValue) })}
      />
      <input
        placeholder="#RRGGBB"
        pattern={HEX}
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="characters"
        {...control}
        {...(onValueChange && {
          onChange: (event) => {
            control.onChange?.(event);
            onValueChange(event.currentTarget.value);
          },
        })}
        {...(held && {
          onBlur: (event) => {
            control.onBlur?.(event);
            const hex = hexOf(value);
            if (hex && hex !== value) onValueChange?.(hex);
          },
        })}
        type="text"
        className={input.root}
        data-variant={unless("frame", variant)}
      />
      {!held && <ColorScript />}
    </span>,
  );
}
