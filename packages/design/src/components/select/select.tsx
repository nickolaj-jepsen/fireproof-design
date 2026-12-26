import type { ComponentProps, ReactNode, RefCallback } from "react";
import { type Labelled, useField } from "../../control.tsx";
import { cx, keep, type Option, optionOf, unless, type Value, type ValueOf } from "../../lib.ts";
import styles from "./select.module.css";

type Native = Omit<
  ComponentProps<"select">,
  "multiple" | "size" | "value" | "defaultValue" | "children"
>;
export type SelectProps<O extends Option = Option> = Native &
  Labelled &
  Value<NoInfer<ValueOf<O>>> & {
    /** `underline` on reading pages with few controls. */
    variant?: "frame" | "underline";
  } & (
    | { options?: undefined; /** `<option>`s, for groups of them. */ children: ReactNode }
    | { options: readonly O[]; children?: undefined }
  );

/** One of many known answers. */
export function Select<const O extends Option>({
  variant,
  options,
  children,
  onValueChange,
  ...props
}: SelectProps<O>) {
  const { control, look, around } = useField(props);
  const start = control.defaultValue;
  return around(
    <span
      {...(control.value !== undefined
        ? { ref: keep<HTMLSelectElement>((select) => (select.value = control.value as string)) }
        : (onValueChange || control.onChange) && { ref: restart(start) })}
      className={cx(styles.root, look.className)}
      style={look.style}
      data-variant={unless("frame", variant)}
    >
      <select
        // React doesn't put a new default in a select that is there already, so the form of an action would lose it. A
        // new select has it, but not the focus. With a handler we are in the browser, and `restart` does it better.
        key={onValueChange || control.onChange ? undefined : start}
        {...control}
        {...(onValueChange && {
          onChange: (event) => {
            control.onChange?.(event);
            onValueChange(event.currentTarget.value as ValueOf<O>);
          },
        })}
      >
        {options?.map(optionOf).map(({ value, label, ...o }) => (
          <option key={value} value={label === value ? undefined : value} disabled={o.disabled}>
            {label}
          </option>
        ))}
        {children}
      </select>
    </span>,
  );
}

/** The default that a select was drawn with last. */
const starts = new WeakMap<HTMLSelectElement, string | undefined>();

/** Gives the select a new default, as React does for an input: it shows it unless something else was chosen. */
const restart =
  (value: string | undefined): RefCallback<HTMLSpanElement> =>
  (around) => {
    const select = around?.querySelector("select");
    if (!select) return;
    const known = starts.has(select);
    const old = starts.get(select);
    starts.set(select, value);
    if (!known || old === value) return;
    const options = [...select.options];
    // Without a default, or with one that isn't there, a browser starts at the first.
    const start = (of: string | undefined) =>
      (options.find((o) => o.value === of) ?? options.find((o) => !o.disabled))?.value ?? "";
    const now = select.value === start(old) ? start(value) : select.value;
    for (const option of options) option.defaultSelected = option.value === value;
    select.value = now;
  };
