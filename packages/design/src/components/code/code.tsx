import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { CodeToken, Highlight } from "../../highlight.ts";
import { cx } from "../../lib.ts";
import { CopyButton } from "../copy/copy.tsx";
import styles from "./code.module.css";

export type { CodeToken, Highlight };

/** `marked` is a line the text is about. The others are what changed. */
export type CodeMark = "marked" | "added" | "removed";

interface Own extends Omit<ComponentProps<"div">, "children"> {
  /** The name of the file, or the language. */
  name?: ReactNode;
  /** What a screen reader calls it. The name, unless set. */
  "aria-label"?: string;
  /** Adds the button that copies all of it. Give your own `CopyButton` when it has to say something else. */
  copy?: ReactNode;
  /** What a screen reader calls that button. "Copy" and the name, unless set. */
  copyLabel?: string;
  /** Wraps long lines, for text, logs and prompts. Lines you build yourself have to be `CodeLine`s. */
  wrap?: boolean;
}
interface FromText {
  code: string;
  /** The language, by the name the highlighter has for it: "ts". */
  lang?: string;
  /** Colors the words. `highlighter` from `@fireproofed/design/shiki` makes one. */
  highlight?: Highlight;
  /** Lines that stand out, by their number: `{ 2: "removed", 3: "added" }`. */
  marks?: Readonly<Record<number, CodeMark>>;
  children?: undefined;
}
interface FromParts {
  /** In place of `code`: text, or `CodeLine`s with a line break after each. */
  children: ReactNode;
  code?: undefined;
  lang?: undefined;
  highlight?: undefined;
  marks?: undefined;
}
export type CodeProps = Own & (FromText | FromParts);

/** Lines of code or output. */
export function Code({
  name,
  "aria-label": label,
  copy,
  copyLabel,
  wrap,
  code,
  lang,
  highlight,
  marks,
  className,
  children,
  ...rest
}: CodeProps) {
  const title = label ?? (typeof name === "string" ? name : "Code");
  return (
    <div {...rest} className={cx(styles.root, className)} data-wrap={wrap ? "" : undefined}>
      {(name || copy) && (
        <div className={styles.head}>
          <span className={styles.name}>{name}</span>
          {copy === true ? (
            <CopyButton
              value=""
              aria-label={copyLabel ?? (title === "Code" ? undefined : `Copy ${title}`)}
            />
          ) : (
            copy
          )}
        </div>
      )}
      <pre
        className={styles.body}
        {...(!wrap && { role: "group", "aria-label": title, tabIndex: 0 })}
      >
        <code data-fp-copy-source="">
          {code === undefined ? children : draw({ code, lang, highlight, marks, wrap })}
        </code>
      </pre>
    </div>
  );
}

function draw({
  code,
  lang,
  highlight,
  marks,
  wrap,
}: Omit<FromText, "children"> & { wrap?: boolean }) {
  const colored = lang === undefined ? undefined : highlight?.(code, lang);
  if (!colored && !marks && !wrap) return code;
  return code.split("\n").flatMap((text, i) => {
    const words = colored?.[i]?.map((token, k) => word(token, `${i}-${k}`)) ?? text;
    const line =
      marks || wrap ? (
        // An element of its own is what it takes to mark a line, or to indent the rest of a long one.
        <CodeLine
          key={i}
          mark={marks?.[i + 1]}
          indent={wrap && text.length - text.trimStart().length}
        >
          {words}
        </CodeLine>
      ) : (
        words
      );
    return [i > 0 && "\n", line].flat();
  });
}

const word = ({ content, color, bold, italic }: CodeToken, key: string): ReactNode =>
  color || bold || italic ? (
    <span
      key={key}
      style={{
        color,
        fontWeight: bold ? "bold" : undefined,
        fontStyle: italic ? "italic" : undefined,
      }}
    >
      {content}
    </span>
  ) : (
    content
  );

export interface CodeLineProps extends ComponentProps<"span"> {
  mark?: CodeMark;
  /** In code that wraps: how many characters it is indented, so that the rest of it is indented too. */
  indent?: number | false;
}

/** One line. Put a line break after it, as in any text. */
export function CodeLine({ mark, indent, className, style, ...rest }: CodeLineProps) {
  const start = indent ? ({ "--fp-code-indent": indent } as CSSProperties) : undefined;
  return (
    <span
      {...rest}
      className={cx(styles.line, className)}
      data-mark={mark}
      style={start ? { ...start, ...style } : style}
    />
  );
}
