import type { ComponentProps, ReactNode } from "react";
import { type ChoiceProps, useRadios } from "../../control.tsx";
import { cx, keepChecked, type Named, type Option } from "../../lib.ts";
import { FieldSet } from "../field/field.tsx";
import styles from "./radio.module.css";

interface Own extends Omit<ComponentProps<"input">, "type"> {
  /** The same for every radio of one question, so that only one of them can be chosen. */
  name: string;
  /** The answer. */
  children?: ReactNode;
  /** What it means, or what it costs, under the text. */
  hint?: ReactNode;
}
export type RadioProps = Own & Named;

/**
 * One answer, for a row of a table or a layout of your own. `RadioGroup` draws a whole question. `className` and `style` go on the label
 * around it, everything else on the input.
 */
export function Radio({ hint, className, style, children, ...rest }: RadioProps) {
  return (
    <label {...keepChecked(rest)} className={cx(styles.root, className)} style={style}>
      <input {...rest} type="radio" />
      {children}
      {hint && <span className={styles.hint}>{hint}</span>}
    </label>
  );
}

export type RadioGroupProps<O extends Option = Option> = ChoiceProps<O>;

/** One of a few answers that have to be read before choosing. */
export function RadioGroup<const O extends Option>({
  options,
  name,
  value,
  defaultValue,
  onValueChange,
  required,
  label,
  hint,
  error,
  layout,
  disabled,
  ...rest
}: RadioGroupProps<O>) {
  const radios = useRadios({
    options,
    name,
    value,
    defaultValue,
    onValueChange,
    required,
  }).map((o) => (
    <Radio key={o.value} {...o.input} hint={o.hint}>
      {o.label}
    </Radio>
  ));
  if (label === undefined)
    return (
      <fieldset {...rest} disabled={disabled}>
        {radios}
      </fieldset>
    );
  return (
    <FieldSet {...rest} {...{ label, hint, error, layout, disabled }}>
      {radios}
    </FieldSet>
  );
}
