import {
  type ComponentProps,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  useId,
} from "react";
import { type Text, useField } from "../../control.tsx";
import { cx, unless } from "../../lib.ts";
import styles from "./field.module.css";

export interface FieldProps extends Text, Omit<ComponentProps<"div">, "children" | "id"> {
  /** Goes in front of the id. */
  name?: string;
  /** The id of the control. Made up unless set. */
  id?: string;
  /** Draws the control. Put what it gets on the element that takes the focus. */
  children: (control: {
    id: string;
    "aria-describedby"?: string;
    "aria-invalid"?: true;
  }) => ReactElement;
}

/** The label, the hint and the error around a control of your own. The others take them as props. */
export function Field({
  children,
  id: given,
  name,
  label,
  hint,
  error,
  layout,
  "aria-describedby": describedBy,
  "aria-invalid": wrong,
  ...outer
}: FieldProps) {
  const { control, around } = useField(
    {
      id: given,
      name,
      label,
      hint,
      error,
      layout,
      "aria-describedby": describedBy,
      "aria-invalid": wrong,
    },
    outer,
  );
  const { id, "aria-describedby": about, "aria-invalid": invalid } = control;
  return around(
    children({
      id: id as string,
      "aria-describedby": about,
      "aria-invalid": invalid ? true : undefined,
    }),
  );
}

export interface FieldSetProps extends Text, ComponentProps<"fieldset"> {
  /** What is wrong and how to fix it. Mark the control that is wrong with `aria-invalid`. */
  error?: ReactNode;
}

/** A few controls that answer one question, such as a width and a height. */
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
  const made = useId();
  const base = id ?? `${rest.name ?? "set"}${made}`;
  return (
    <fieldset
      {...rest}
      aria-describedby={
        cx(rest["aria-describedby"], !!error && `${base}-error`, !!hint && `${base}-hint`) ||
        undefined
      }
      id={id}
      className={cx(styles.root, className)}
      data-layout={unless("stack", layout)}
    >
      <legend className={styles.label}>{label}</legend>
      {children}
      {error && (
        <p className={styles.error} id={`${base}-error`}>
          {error}
        </p>
      )}
      {hint && (
        <p className={styles.hint} id={`${base}-hint`}>
          {hint}
        </p>
      )}
    </fieldset>
  );
}

export interface FieldGroupProps extends ComponentProps<"div"> {
  /** `row` puts the labels beside the controls, where there is room for both. For all that is in the group. */
  layout?: "stack" | "row";
  /** How wide the labels are when they stand beside the controls. 10rem unless set. */
  labelWidth?: string;
}

/** Fields under each other. */
export function FieldGroup({ layout, labelWidth, className, style, ...rest }: FieldGroupProps) {
  const width = labelWidth ? ({ "--fp-field-label": labelWidth } as CSSProperties) : undefined;
  return (
    <div
      {...rest}
      className={cx(styles.group, className)}
      style={width ? { ...width, ...style } : style}
      data-layout={unless("stack", layout)}
    />
  );
}

/** The buttons that end a form, the main one first. */
export function FieldActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.actions, className)} />;
}
