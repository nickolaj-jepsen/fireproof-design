import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./changelog.module.css";

/** Versions and what changed in them, the newest first. */
export function Changelog({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.root, className)} />;
}

export interface ReleaseProps extends ComponentProps<"section"> {
  /** The number, or "Unreleased". */
  version: ReactNode;
  /** When it came out, as `2026-12-12`. */
  date?: string;
  /** A word beside the version, such as a state. */
  note?: ReactNode;
  /** The level of its heading. Changes are one level under it. */
  level?: 2 | 3 | 4;
}

/** One version. Holds `Changes`, or prose from a Markdown file. */
export function Release({
  version,
  date,
  note,
  level = 3,
  className,
  children,
  ...rest
}: ReleaseProps) {
  const Heading = `h${level}` as const;
  return (
    <section {...rest} className={cx(styles.release, className)}>
      <Heading className={styles.title}>
        <span className={styles.version}>{version}</span>
        {date && (
          <time className={styles.date} dateTime={date}>
            {date}
          </time>
        )}
        {note}
      </Heading>
      {children}
    </section>
  );
}

export interface ChangesProps extends ComponentProps<"div"> {
  /** Added, Changed, Fixed or Removed. Leave it out when a version has only a few changes. */
  kind?: ReactNode;
  /** The level of its heading, one under the version. */
  level?: 3 | 4 | 5;
}

/** Changes of one kind. */
export function Changes({ kind, level = 4, className, children, ...rest }: ChangesProps) {
  const Heading = `h${level}` as const;
  return (
    <div {...rest} className={cx(styles.group, className)}>
      {kind && <Heading className={styles.kind}>{kind}</Heading>}
      <ul>{children}</ul>
    </div>
  );
}

export interface ChangeProps extends ComponentProps<"li"> {
  /** Set when the reader has to do something because of it. Puts "Breaking:" before the sentence, or your own words. */
  breaking?: boolean | string;
}

/** One change, in a sentence. */
export function Change({ breaking, children, ...rest }: ChangeProps) {
  return (
    <li {...rest}>
      {breaking && <strong>{breaking === true ? "Breaking:" : breaking}</strong>}
      {breaking && " "}
      {children}
    </li>
  );
}
