import type { ComponentProps, ReactNode } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./field.module.css";

export interface FieldProps extends Omit<ComponentProps<"div">, "id"> {
  /** The id of the control inside. The hint and the error are `<id>-hint` and `<id>-error`. */
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  /** What is wrong and how to fix it. Set `aria-invalid` on the control as well. */
  error?: ReactNode;
  /** `row` puts the label beside the control, in a `FieldGroup` with room for both. */
  layout?: "stack" | "row";
}

/** The value of `aria-describedby` for a control with a hint, an error, or both. */
export const describedBy = (id: string, ...parts: ("error" | "hint")[]): string =>
  parts.map((part) => `${id}-${part}`).join(" ");

/** A control with its label, hint and error. */
export function Field({
  id,
  label,
  hint,
  error,
  layout,
  className,
  children,
  ...rest
}: FieldProps) {
  return (
    <div {...rest} className={cx(styles.root, className)} data-layout={unless("stack", layout)}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p className={styles.error} id={`${id}-error`}>
          {error}
        </p>
      )}
      {hint && (
        <p className={styles.hint} id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}

export interface FieldSetProps extends ComponentProps<"fieldset"> {
  /** The question all the controls inside answer. */
  label: ReactNode;
}

/** Several controls that answer one question, such as radios. */
export function FieldSet({ label, className, children, ...rest }: FieldSetProps) {
  return (
    <fieldset {...rest} className={cx(styles.root, className)}>
      <legend className={styles.label}>{label}</legend>
      {children}
    </fieldset>
  );
}

/** Fields under each other. */
export function FieldGroup({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.group, className)} />;
}
