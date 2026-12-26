import type { ComponentProps, ReactNode } from "react";
import { type Current, currentAs, cx, type LinkElement } from "../../lib.ts";
import { List } from "../list/list.tsx";
import list from "../list/list.module.css";
import styles from "./files.module.css";

/** Files to download or look at. */
export function Files({ className, ...rest }: ComponentProps<"ul">) {
  return <List {...rest} className={cx(styles.root, className)} />;
}

export interface FileRowProps extends Omit<ComponentProps<"li">, "children"> {
  name: ReactNode;
  /** Where the file is shown. The whole row is the target. */
  href?: string;
  /** Set for the file that is on this page. */
  current?: Current;
  /** With its unit: "248 kB". */
  size?: ReactNode;
  /** Icon buttons, the same for every file: copy the link, download. */
  actions?: ReactNode;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

export function FileRow({
  name,
  href,
  current,
  size,
  actions,
  className,
  link: A = "a",
  ...rest
}: FileRowProps) {
  const label = cx(list.name, styles.name);
  const mark = currentAs("page", current);
  return (
    <li suppressHydrationWarning {...rest} className={cx(list.row, className)}>
      {href === undefined ? (
        <span className={label} aria-current={mark}>
          {name}
        </span>
      ) : (
        <A className={label} href={href} aria-current={mark}>
          {name}
        </A>
      )}
      {(size || actions) && (
        <div className={cx(list.end, styles.end)}>
          {size && <span>{size}</span>}
          {actions}
        </div>
      )}
    </li>
  );
}

export interface FileFolderProps extends ComponentProps<"li"> {
  name: ReactNode;
  /** The files in it, and other folders. */
  children: ReactNode;
}

export function FileFolder({ name, className, children, ...rest }: FileFolderProps) {
  return (
    <li {...rest} className={cx(styles.folder, className)}>
      <div className={list.row}>
        <span className={cx(list.name, styles.title)}>{name}</span>
      </div>
      <ul role="list" className={styles.inside}>
        {children}
      </ul>
    </li>
  );
}
