import type { ComponentProps } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./input.module.css";

interface Own {
  /** `underline` on reading pages with few controls. */
  variant?: "frame" | "underline";
}
export interface InputProps extends ComponentProps<"input">, Own {}
export interface TextareaProps extends ComponentProps<"textarea">, Own {}

/** One line of text, or a number, a date and the like by its `type`. */
export function Input({ variant, className, ...rest }: InputProps) {
  return (
    <input
      type="text"
      {...rest}
      className={cx(styles.root, className)}
      data-variant={unless("frame", variant)}
    />
  );
}

/** Several lines of text. It grows with what is written in it. */
export function Textarea({ variant, className, ...rest }: TextareaProps) {
  return (
    <textarea
      {...rest}
      className={cx(styles.root, className)}
      data-variant={unless("frame", variant)}
    />
  );
}
