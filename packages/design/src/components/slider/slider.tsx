import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./slider.module.css";

export interface SliderProps extends Omit<ComponentProps<"input">, "type"> {
  id: string;
  /** Shows the value after the track, with this unit: "%" or " mm". The shared script keeps it up to date. */
  unit?: string;
  /** What to show after the track instead, when your own state keeps it up to date. */
  output?: ReactNode;
  /** The width of the longest value, such as `6ch`. It keeps the track from changing length. */
  outputWidth?: string;
}

/** The value it starts with, with as many decimals as its steps. The browser starts in the middle. */
function startOf({ value, defaultValue, min = 0, max = 100, step = 1 }: Partial<SliderProps>) {
  const start = Number(value ?? defaultValue ?? (Number(min) + Number(max)) / 2);
  return start.toFixed(String(step).split(".")[1]?.length ?? 0);
}

/**
 * About how much. Put it in a `Field`, which gives it a label. `className` and `style` go on the element
 * around it, everything else on the input.
 */
export function Slider({ unit, output, outputWidth, className, style, ...rest }: SliderProps) {
  const text = unit === undefined ? undefined : startOf(rest) + unit;
  const width = outputWidth ? ({ "--fp-slider-output": outputWidth } as CSSProperties) : undefined;
  return (
    <span className={cx(styles.root, className)} style={width ? { ...width, ...style } : style}>
      <input aria-valuetext={text} {...rest} type="range" />
      {text === undefined ? (
        output !== undefined && (
          <output htmlFor={rest.id} aria-live="off">
            {output}
          </output>
        )
      ) : (
        <output htmlFor={rest.id} aria-live="off" data-fp-slider={unit} data-fp-script="">
          {text}
        </output>
      )}
    </span>
  );
}
