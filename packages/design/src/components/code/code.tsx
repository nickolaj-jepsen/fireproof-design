import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx } from "../../lib.ts";
import { CopyButton } from "../copy/copy.tsx";
import styles from "./code.module.css";

export interface CodeProps extends ComponentProps<"div"> {
  /** The name of the file, or the language. */
  name?: ReactNode;
  /** What a screen reader calls it. The name, unless set. */
  label?: string;
  /** Adds the button that copies all of it. Give your own `CopyButton` when it has to say something else. */
  copy?: ReactNode;
  /** What a screen reader calls that button. "Copy" and the name, unless set. */
  copyLabel?: string;
  /** Wraps long lines, for text, logs and prompts. Lines you build yourself have to be `CodeLine`s. */
  wrap?: boolean;
  /** The code as text. Or give `html`, or `CodeLine`s as children. */
  code?: string;
  /** What a highlighter made of it: the inside of a `<code>`. */
  html?: string;
}

/** Lines of code or output. */
export function Code({
  name,
  label,
  copy,
  copyLabel,
  wrap,
  code,
  html,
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
        {html === undefined ? (
          <code data-fp-copy-source="">
            {code !== undefined && wrap ? lines(code) : code}
            {children}
          </code>
        ) : (
          <code data-fp-copy-source="" dangerouslySetInnerHTML={{ __html: html }} />
        )}
      </pre>
    </div>
  );
}

/** Each line in an element of its own, which is what it takes to indent the rest of a long one. */
const lines = (text: string): ReactNode[] =>
  text.split("\n").flatMap((line, i) => {
    const indent = line.length - line.trimStart().length;
    return [
      i > 0 && "\n",
      <CodeLine key={i} indent={indent}>
        {line}
      </CodeLine>,
    ];
  });

export interface CodeLineProps extends ComponentProps<"span"> {
  /** `marked` is a line the text is about. The others are what changed. */
  mark?: "marked" | "added" | "removed";
  /** In code that wraps: how many characters it is indented, so that the rest of it is indented too. */
  indent?: number;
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
