import type { ComponentProps } from "react";
import { type ChoiceProps, useRadios } from "../../control.tsx";
import {
  type Announced,
  type Current,
  currentAs,
  cx,
  keepChecked,
  type LinkElement,
  type Option,
  optionOf,
  unless,
  type ValueOf,
} from "../../lib.ts";
import { MarksScript } from "../../scripts/react/marks.tsx";
import { FieldSet } from "../field/field.tsx";
import styles from "./segmented.module.css";

interface Own {
  /** `underline` drops the frame, for a bar that already has one or a page with few controls. */
  variant?: "frame" | "underline";
}
export type SegmentedProps<O extends Option = Option> = ChoiceProps<O> & Own;

/** 2 to 5 choices side by side, one of them chosen: the first, unless you say another. */
export function Segmented<const O extends Option>({
  options,
  name,
  value,
  defaultValue = optionOf(options[0] as Option).value as ValueOf<O>,
  onValueChange,
  required,
  variant,
  label,
  hint,
  error,
  layout,
  disabled,
  className,
  style,
  ...rest
}: SegmentedProps<O>) {
  const radios = useRadios({
    options,
    name,
    value,
    defaultValue,
    onValueChange,
    required,
    disabled,
  });
  const row = (look: object) => (
    <div
      {...look}
      className={cx(styles.root, label === undefined && className)}
      data-variant={unless("frame", variant)}
    >
      {radios.map((o) => (
        <label key={o.value} {...keepChecked(o.input)} className={styles.item}>
          <input {...o.input} type="radio" />
          {o.label}
        </label>
      ))}
      <MarksScript />
    </div>
  );
  if (label === undefined) return row({ role: "radiogroup", ...rest, style });
  return (
    <FieldSet {...rest} {...{ label, hint, error, layout, className, style }}>
      {row({})}
    </FieldSet>
  );
}

export type SegmentedNavProps = ComponentProps<"nav"> & Own & Announced;

/** 2 to 5 linked views side by side, each with an address of its own. */
export function SegmentedNav({ variant, className, children, ...rest }: SegmentedNavProps) {
  return (
    <nav {...rest} className={cx(styles.root, className)} data-variant={unless("frame", variant)}>
      {children}
      <MarksScript />
    </nav>
  );
}

export interface SegmentedLinkProps extends ComponentProps<"a"> {
  href: string;
  /** This is the view the reader is on. */
  current?: Current;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

/** One view. */
export function SegmentedLink({ current, className, link: A = "a", ...rest }: SegmentedLinkProps) {
  return (
    <A aria-current={currentAs("page", current)} {...rest} className={cx(styles.item, className)} />
  );
}
