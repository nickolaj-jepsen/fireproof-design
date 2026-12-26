import { type ComponentProps, type CSSProperties, useId } from "react";
import { type Labelled, useField } from "../../control.tsx";
import { cx, type Value } from "../../lib.ts";
import { SliderScript } from "../../scripts/react/slider.tsx";
import styles from "./slider.module.css";

type Native = Omit<
  ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "min" | "max" | "step"
>;
export type SliderProps = Native &
  Labelled & {
    min?: number;
    max?: number;
    step?: number;
    /** The width of the longest value, such as `7ch`. Worked out from `min` and `max` unless set. */
    outputWidth?: string;
  } & (
    | (Value<number> & {
        /** Shows the value after the track, with this unit: "%" or " mm". */ unit?: string;
        format?: undefined;
      })
    | (Extract<Value<number>, { value: number }> & {
        unit?: undefined;
        /** Shows the value in other words: "Coarse". */ format: (value: number) => string;
      })
  );

/** About how much. */
export function Slider({
  unit,
  format,
  min,
  max,
  step,
  outputWidth,
  onValueChange,
  ...props
}: SliderProps) {
  const { control: given, look, around } = useField(props);
  const made = useId();
  // The value finds its slider by the id, also where nothing else needs one.
  const control = { ...given, id: given.id ?? `${given.name ?? "slider"}${made}` };
  /** The script writes the value when the browser holds it, and React when your state does. Never both. */
  const script = unit !== undefined && control.value === undefined;
  const [low, high] = [min ?? 0, max ?? 100];
  const places = String(step ?? 1).split(".")[1]?.length ?? 0;
  const say = format ?? (unit === undefined ? undefined : (n: number) => n.toFixed(places) + unit);
  const text = say?.(control.value ?? control.defaultValue ?? (low + high) / 2);
  const longest = say && Math.max(say(low).length, say(high).length);
  // 4 is what the CSS gives by itself.
  const wide = outputWidth ?? (longest && longest > 4 ? `${longest}ch` : undefined);
  const width = wide ? ({ "--fp-slider-output": wide } as CSSProperties) : undefined;
  return around(
    <span
      className={cx(styles.root, look.className)}
      style={width ? { ...width, ...look.style } : look.style}
    >
      <input
        suppressHydrationWarning={script}
        aria-valuetext={text}
        {...control}
        {...(onValueChange && {
          onChange: (event) => {
            control.onChange?.(event);
            onValueChange(event.currentTarget.valueAsNumber);
          },
        })}
        min={min}
        max={max}
        step={step}
        type="range"
      />
      {text !== undefined && (
        <output
          htmlFor={control.id}
          aria-live="off"
          data-fp-slider={script ? unit : undefined}
          data-fp-script=""
          suppressHydrationWarning
        >
          {text}
        </output>
      )}
      {script && <SliderScript />}
    </span>,
  );
}
