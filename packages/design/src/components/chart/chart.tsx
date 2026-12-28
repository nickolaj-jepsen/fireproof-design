import type { ComponentProps, CSSProperties, ReactNode } from "react";
import {
  type Amount,
  type ChartColumn,
  type ChartSeries,
  known,
  lines,
  most,
} from "../../chart.ts";
import { cx } from "../../lib.ts";
import { Details } from "../details/details.tsx";
import styles from "./chart.module.css";

export type { ChartColumn, ChartSeries };

export interface ChartProps extends Omit<ComponentProps<"figure">, "title"> {
  /** What is drawn, and its unit: "Tokens a week, in millions". */
  title: ReactNode;
  /** The level of the title in the page. 3 unless set. */
  level?: 2 | 3 | 4;
  /** What the drawing shows, in 1 or 2 short sentences. */
  text: ReactNode;
  /** `ChartColumns` or `ChartLines`. */
  children: ReactNode;
  /** All the numbers, in a `Table`. Pointing at the drawing needs a mouse, and the table works for everybody. */
  table: ReactNode;
  /** What opens the table: "All 28 days". */
  tableLabel?: ReactNode;
}

/** A drawing with a title, the sentence it proves, and its numbers. */
export function Chart({
  title,
  level = 3,
  text,
  table,
  tableLabel = "All the numbers",
  className,
  children,
  ...rest
}: ChartProps) {
  const Title = `h${level}` as const;
  return (
    <figure {...rest} className={cx(styles.root, className)}>
      <figcaption>
        <Title>{title}</Title>
        <p>{text}</p>
      </figcaption>
      {children}
      <Details summary={tableLabel}>{table}</Details>
    </figure>
  );
}

interface Drawing extends Omit<ComponentProps<"div">, "children"> {
  /** What is drawn, and from when to when: "Runs a day, Nov 30 to Dec 27, and how many failed". */
  "aria-label": string;
  /** What the full height stands for. The largest value unless set. Give the same to all that are compared. */
  max?: number;
  /** How tall it is, in lines of text. 7 unless set. */
  height?: number;
}

export interface ChartColumnsProps extends Drawing {
  /** The oldest first. */
  columns: readonly ChartColumn[];
  /** A line across the columns, and its words: `{ value: 20, text: "Limit 20" }`. */
  limit?: { value: number; text: string };
}

const amount = (value: Amount, part?: number): CSSProperties | undefined =>
  known(value)
    ? ({ "--fp-chart-value": value, "--fp-chart-part": part || undefined } as CSSProperties)
    : undefined;

/** Amounts over time, as needles that can be pointed at. */
export function ChartColumns({
  columns,
  limit,
  max,
  height,
  className,
  style,
  ...rest
}: ChartColumnsProps) {
  const top = max && max > 0 ? max : most([...columns.map(({ value }) => value), limit?.value]);
  return (
    <div
      role="img"
      {...rest}
      className={cx(styles.columns, className)}
      style={{ "--fp-chart-max": top, "--fp-chart-height": height, ...style } as CSSProperties}
    >
      {limit && (
        <span className={styles.limit} style={{ "--fp-chart-value": limit.value } as CSSProperties}>
          {limit.text}
        </span>
      )}
      {columns.map(({ value, part, read, text, date, note, failed, open, apart }, i) => (
        <div
          key={i}
          data-none={known(value) ? undefined : ""}
          data-open={open ? "" : undefined}
          data-apart={apart ? "" : undefined}
          style={amount(value, part)}
        >
          {read && (
            <p>
              {read.map((words, k) =>
                part && k === read.length - 1 ? (
                  <em key={k}>{words}</em>
                ) : (
                  <span key={k}>{words}</span>
                ),
              )}
            </p>
          )}
          {text !== undefined && <b>{text}</b>}
          {(date || note || failed) && (
            <span>
              {date}
              {note && <small>{note}</small>}
              {failed && <em>{failed}</em>}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export interface ChartLinesProps extends Drawing {
  /** Up to 4 lines. The first is the one the chart is about. */
  series: readonly ChartSeries[];
  /** The first date, in words. */
  start: string;
  /** The last date. */
  end: string;
}

const place = (x: number, value: number): CSSProperties =>
  ({ "--fp-chart-x": x, "--fp-chart-value": value }) as CSSProperties;

/** Up to 4 lines over time, each with its number and its name at its end. */
export function ChartLines({
  series,
  start,
  end,
  max,
  height,
  className,
  style,
  ...rest
}: ChartLinesProps) {
  const { max: top, drawn } = lines(series, max, height ?? 7);
  return (
    <div
      role="img"
      {...rest}
      className={cx(styles.lines, className)}
      style={{ "--fp-chart-max": top, "--fp-chart-height": height, ...style } as CSSProperties}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {drawn
          .map(({ color, path }, i) => (
            <g key={i} data-series={color}>
              {drawn.length > 1 && <path d={path} />}
              <path d={path} />
            </g>
          ))
          .toReversed()}
      </svg>
      {drawn.map(
        ({ mark }, i) =>
          mark && (
            <b key={i} style={place(mark.x, mark.value)}>
              {mark.text}
            </b>
          ),
      )}
      {drawn.map(
        ({ color, value, end: x }, i) =>
          x !== undefined && x < 100 && <i key={i} data-series={color} style={place(x, value)} />,
      )}
      {drawn.map(({ name, text, color, value, shift, end: x }, i) => (
        <p
          key={i}
          data-series={color}
          data-early={x === 100 ? undefined : ""}
          style={{ "--fp-chart-value": value, "--fp-chart-shift": shift } as CSSProperties}
        >
          <b>{text}</b>
          {name && <span>{name}</span>}
        </p>
      ))}
      <span>{start}</span>
      <span>{end}</span>
    </div>
  );
}
