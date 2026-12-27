import { type ComponentProps, Fragment, type ReactNode } from "react";
import { cx } from "../../lib.ts";
import { CopyButton } from "../copy/copy.tsx";
import styles from "./command.module.css";
import { words } from "./words.ts";

export interface CommandProps extends Omit<ComponentProps<"div">, "children"> {
  /** What to run, without a `$`. */
  command: string;
  /** What a screen reader calls the button. Name the command when the page has more than one: "Copy the install command". */
  copyLabel?: string;
  /** Your own `CopyButton`, when it has to say something else. */
  copy?: ReactNode;
}

/** One shell command, ready to copy. */
export function Command({ command, copyLabel, copy, className, ...rest }: CommandProps) {
  return (
    <div {...rest} className={cx(styles.root, className)}>
      <code className={styles.text} data-fp-copy-source="">
        {words(command).map((word, i) =>
          typeof word === "string" ? (
            <Fragment key={i}>{word}</Fragment>
          ) : (
            <span key={i} className={styles.word}>
              {word.map((piece, n) => (
                <Fragment key={n}>
                  {n > 0 && <wbr />}
                  {piece}
                </Fragment>
              ))}
            </span>
          ),
        )}
      </code>
      {copy ?? <CopyButton value="" aria-label={copyLabel} />}
    </div>
  );
}
