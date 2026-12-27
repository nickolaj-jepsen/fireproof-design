/** What the controls share. Not public. */
import {
  type ComponentProps,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  useId,
} from "react";
import styles from "./components/field/field.module.css";
import { cx, type Option, optionOf, unless, type Value, type ValueOf } from "./lib.ts";

export interface Text {
  /** What the control is for. It always shows. */
  label: ReactNode;
  /** What to know before filling it in. */
  hint?: ReactNode;
  /** What is wrong and how to fix it. It marks the control as wrong as well. */
  error?: ReactNode;
  /** `row` puts the label beside the control, in a `FieldGroup` with room for both. Set it there for all of them. */
  layout?: "stack" | "row";
}
type NoText = { [K in keyof Text]?: undefined };
/** A label, or one of these where something else on the page says it, such as the head of a table. */
export type Labelled =
  | (NoText & { id: string })
  | (NoText & { "aria-labelledby": string })
  | (NoText & { "aria-label": string })
  // Last, and with all of them in it: TypeScript then says that the `label` is missing.
  | (Text & {
      id?: string | undefined;
      "aria-labelledby"?: string | undefined;
      "aria-label"?: string | undefined;
    });

interface Given {
  id?: string;
  name?: string;
  className?: string;
  style?: CSSProperties;
  "aria-describedby"?: string;
  "aria-invalid"?: ComponentProps<"input">["aria-invalid"];
}

/** Takes the words off the props of a control, and gives back what puts them around it. */
export function useField<P extends Given>(
  { label, hint, error, layout, className, style, ...rest }: P & Partial<Text>,
  outer?: HTMLAttributes<HTMLDivElement>,
) {
  const made = useId();
  const given = rest as Given;
  if (label === undefined)
    return {
      control: rest as unknown as Omit<P, keyof Text | "className" | "style"> & Given,
      look: { className, style },
      around: (c: ReactNode) => c as ReactElement,
    };
  // The name goes in front: 2 parts of a page that a server draws one by one can count to the same number.
  const id = given.id ?? `${given.name ?? "field"}${made}`;
  const about = cx(given["aria-describedby"], !!error && `${id}-error`, !!hint && `${id}-hint`);
  return {
    control: {
      ...rest,
      id,
      "aria-describedby": about || undefined,
      "aria-invalid": given["aria-invalid"] ?? (error ? true : undefined),
    } as unknown as Omit<P, keyof Text | "className" | "style"> & Given,
    look: {} as { className?: string; style?: CSSProperties },
    around: (control: ReactNode) => (
      <div
        style={style}
        {...outer}
        className={cx(styles.root, className, outer?.className)}
        data-layout={unless("stack", layout)}
      >
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
        {control}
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
    ),
  };
}

/** `null` in your state is no answer yet. */
type Held<T> =
  | { value: T | null; onValueChange: (value: T) => void; defaultValue?: undefined }
  | Extract<Value<T>, { value?: undefined }>;
type Outer = Omit<HTMLAttributes<HTMLElement>, "children" | "defaultValue" | "onChange">;
export type ChoiceProps<O extends Option> = Outer &
  Labelled & {
    options: readonly O[];
    /** The form is not sent without an answer. */
    required?: boolean;
    disabled?: boolean;
  } & (
    | (Held<NoInfer<ValueOf<O>>> & { /** What the answer is called in the form. */ name: string })
    | (Extract<Held<NoInfer<ValueOf<O>>>, { onValueChange: unknown }> & { name?: undefined })
  );

interface Radios {
  options: readonly Option[];
  name?: string;
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (value: never) => void;
  required?: boolean;
  disabled?: boolean;
}
/** The radios of one question: what each of them gets, and its option. */
export function useRadios({
  options,
  name,
  value,
  defaultValue,
  onValueChange,
  required,
  disabled,
}: Radios) {
  const made = useId();
  return options.map((option) => {
    const o = optionOf(option);
    const input: ComponentProps<"input"> & { name: string } = {
      name: name ?? made,
      value: o.value,
      disabled: o.disabled ?? disabled,
      required,
      ...(value === undefined
        ? { defaultChecked: o.value === defaultValue }
        : { checked: o.value === value }),
      ...(onValueChange && { onChange: () => onValueChange(o.value as never) }),
    };
    return { ...o, input };
  });
}
