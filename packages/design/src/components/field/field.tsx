import type { ComponentProps, CSSProperties, ReactNode } from "react";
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
  /** With an `id` on the set, a screen reader says the hint and the error along with the question. */
  hint?: ReactNode;
  /** What is wrong and how to fix it. */
  error?: ReactNode;
  /** `row` puts the question beside the controls, in a `FieldGroup` with room for both. */
  layout?: "stack" | "row";
}

/** A few controls that answer one question, such as radios. */
export function FieldSet({
  id,
  label,
  hint,
  error,
  layout,
  className,
  children,
  ...rest
}: FieldSetProps) {
  const parts = [error && ("error" as const), hint && ("hint" as const)].filter((p) => !!p);
  return (
    <fieldset
      aria-describedby={id && parts.length ? describedBy(id, ...parts) : undefined}
      {...rest}
      id={id}
      className={cx(styles.root, className)}
      data-layout={unless("stack", layout)}
    >
      <legend className={styles.label}>{label}</legend>
      {children}
      {error && (
        <p className={styles.error} id={id && `${id}-error`}>
          {error}
        </p>
      )}
      {hint && (
        <p className={styles.hint} id={id && `${id}-hint`}>
          {hint}
        </p>
      )}
    </fieldset>
  );
}

export interface FieldGroupProps extends ComponentProps<"div"> {
  /** How wide the labels are when they stand beside the controls. 10rem unless set. */
  labelWidth?: string;
}

/** Fields under each other. */
export function FieldGroup({ labelWidth, className, style, ...rest }: FieldGroupProps) {
  const width = labelWidth ? ({ "--fp-field-label": labelWidth } as CSSProperties) : undefined;
  return (
    <div
      {...rest}
      className={cx(styles.group, className)}
      style={width ? { ...width, ...style } : style}
    />
  );
}

/** The buttons that end a form, the main one first. */
export function FieldActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.actions, className)} />;
}
