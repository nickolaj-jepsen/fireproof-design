import type { ComponentProps } from "react";
import { type Labelled, useField } from "../../control.tsx";
import { cx, unless } from "../../lib.ts";
import styles from "./input.module.css";

interface Own {
  /** `underline` on reading pages with few controls. */
  variant?: "frame" | "underline";
}
export type InputProps = ComponentProps<"input"> & Own & Labelled;
export type TextareaProps = ComponentProps<"textarea"> & Own & Labelled;

/** One line of text, or a number, a date and the like by its `type`. */
export function Input({ variant, ...props }: InputProps) {
  const { control, look, around } = useField(props);
  return around(
    <input
      type="text"
      {...control}
      className={cx(styles.root, look.className)}
      style={look.style}
      data-variant={unless("frame", variant)}
    />,
  );
}

/** Many lines of text. It grows with what is written in it. */
export function Textarea({ variant, ...props }: TextareaProps) {
  const { control, look, around } = useField(props);
  return around(
    <textarea
      {...control}
      className={cx(styles.root, look.className)}
      style={look.style}
      data-variant={unless("frame", variant)}
    />,
  );
}
