import type { ComponentProps, ReactNode } from "react";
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
  return around(
    <span
      className={cx(styles.root, look.className)}
      style={look.style}
      data-variant={unless("frame", variant)}
    >
      <select
        // React doesn't put a new default in a select that is there already, so the form of an action would lose it.
        key={control.defaultValue}
        {...control}
        {...(control.value !== undefined && {
          ref: keep(control.ref, (select) => (select.value = control.value as string)),
        })}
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
