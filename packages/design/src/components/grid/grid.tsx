import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx, type LinkElement, metaOf, unless } from "../../lib.ts";
import styles from "./grid.module.css";

export interface GridProps extends ComponentProps<"ul"> {
  /** The least width of a tile. The grid has as many columns as fit. 16rem unless set. */
  min?: string;
  /** The shape of the pictures, such as `16 / 9`. 3 / 2 unless set. */
  ratio?: string;
  /** `contain` shows the whole picture with space around it, for parts and drawings. */
  fit?: "cover" | "contain";
}

/** Many things at once, each with a picture and a name. */
export function Grid({ min, ratio, fit, className, style, ...rest }: GridProps) {
  const own = {
    ...(min && { "--fp-grid-min": min }),
    ...(ratio && { "--fp-grid-ratio": ratio }),
  } as CSSProperties;
  return (
    <ul
      suppressHydrationWarning
      role="list"
      {...rest}
      className={cx(styles.root, className)}
      data-fit={unless("cover", fit)}
      style={min || ratio ? { ...own, ...style } : style}
    />
  );
}

export interface GridTileProps extends Omit<ComponentProps<"li">, "children"> {
  /** An `img`, a `video`, an `svg`, or the image element of your framework. */
  picture: ReactNode;
  name: ReactNode;
  /** Where it goes. The whole tile is the target. */
  href?: string;
  /** One sentence, when the picture and the name don't say enough. */
  text?: ReactNode;
  /** Short facts under the name: a size, a date. When there are 2, a list of texts, or an element for each. */
  meta?: ReactNode;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}

export function GridTile({
  picture,
  name,
  href,
  text,
  meta,
  className,
  link: A = "a",
  ...rest
}: GridTileProps) {
  const facts = metaOf(meta);
  return (
    <li suppressHydrationWarning {...rest} className={cx(styles.tile, className)}>
      <div className={styles.picture}>{picture}</div>
      {href === undefined ? (
        <span className={styles.name}>{name}</span>
      ) : (
        <A className={styles.name} href={href}>
          {name}
        </A>
      )}
      {text && <p className={styles.text}>{text}</p>}
      {facts && <div className={styles.meta}>{facts}</div>}
    </li>
  );
}
