import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { CodeToken, Highlight } from "../../highlight.ts";
import { cx } from "../../lib.ts";
import { CopyButton } from "../copy/copy.tsx";
import styles from "./code.module.css";

export type { CodeToken, Highlight };

/** `marked` is a line the text is about. The others are what changed. */
export type CodeMark = "marked" | "added" | "removed";

/** Words of the copy button, for another language. */
export interface CodeWords {
  copy: string;
  copied: string;
  failed: string;
}

export interface CodeProps extends Omit<ComponentProps<"div">, "children"> {
  code: string;
  /** The name of the file, or the language. */
  name?: ReactNode;
  /** What a screen reader calls it. The name, unless set. */
  "aria-label"?: string;
  /** Adds the button that copies all of it. */
  copy?: boolean;
  /** What a screen reader calls that button. "Copy" and the name, unless set. */
  copyLabel?: string;
  /** Words of the copy button, for another language. */
  words?: Partial<CodeWords>;
  /** Wraps long lines, for text, logs and prompts. */
  wrap?: boolean;
  /** The language, by the name the highlighter has for it: "ts". */
  lang?: string;
  /** Colors the words. `highlighter` from `@fireproofed/design/shiki` makes one. */
  highlight?: Highlight;
  /** Lines that stand out, by their number: `{ 2: "removed", 3: "added" }`. */
  marks?: Readonly<Record<number, CodeMark>>;
}

/** Lines of code or output. */
export function Code({
  name,
  "aria-label": label,
  copy,
  copyLabel,
  words,
  wrap,
  code,
  lang,
  highlight,
  marks,
  className,
  ...rest
}: CodeProps) {
  const title = label ?? (typeof name === "string" ? name : "Code");
  const copyText = words?.copy ?? "Copy";
  return (
    <div {...rest} className={cx(styles.root, className)} data-wrap={wrap ? "" : undefined}>
      {(name || copy) && (
        <div className={styles.head}>
          <span className={styles.name}>{name}</span>
          {copy && (
            <CopyButton
              value=""
              done={words?.copied}
              failed={words?.failed}
              aria-label={copyLabel ?? (title === "Code" ? undefined : `${copyText} ${title}`)}
            >
              {copyText}
            </CopyButton>
          )}
        </div>
      )}
      <pre
        className={styles.body}
        {...(!wrap && { role: "group", "aria-label": title, tabIndex: 0 })}
      >
        <code data-fp-copy-source="">{draw({ code, lang, highlight, marks, wrap })}</code>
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
}: Pick<CodeProps, "code" | "lang" | "highlight" | "marks" | "wrap">) {
  const colored = lang === undefined ? undefined : highlight?.(code, lang);
  if (!colored && !marks && !wrap) return code;
  return code.split("\n").flatMap((text, i) => {
    const words = colored?.[i]?.map((token, k) => word(token, `${i}-${k}`)) ?? text;
    const indent = wrap ? text.length - text.trimStart().length : 0;
    const line =
      marks || wrap ? (
        // An element of its own is what it takes to mark a line, or to indent the rest of a long one.
        <span
          key={i}
          className={styles.line}
          data-mark={marks?.[i + 1]}
          style={indent ? ({ "--fp-code-indent": indent } as CSSProperties) : undefined}
        >
          {words}
        </span>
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
