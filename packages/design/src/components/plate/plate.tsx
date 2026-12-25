import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx, type LinkElement } from "../../lib.ts";
import styles from "./plate.module.css";

interface Picture {
  src: string;
  srcSet?: string;
  sizes?: string;
  /** What the picture shows, for someone who can't see it. Empty when the caption says it all. */
  alt: string;
  /** Its size in CSS pixels, so its place is kept while it loads. Half of the file's own for a sharp screenshot. */
  width: number;
  height: number;
  /** `eager` for a picture at the top of the page. */
  loading?: "lazy" | "eager";
  children?: undefined;
}
/** A video, an inline SVG or an image element of your framework, in place of `src`. */
interface Drawn {
  children: ReactNode;
  src?: undefined;
}
interface Own {
  caption?: ReactNode;
  /** Who made it, at the end of the caption. */
  credit?: ReactNode;
  /** Where the full size is. The whole picture is the link. */
  href?: string;
  /** For a drawing or a picture without a background: on the page itself, or on a ground of its own. */
  ground?: "none" | "raised";
  /** The most height the picture takes, such as `70svh`. No limit unless set. */
  maxHeight?: string;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
}
export type PlateProps = Own &
  (Picture | Drawn) &
  Omit<ComponentProps<"figure">, keyof Own | keyof Picture>;

/** A picture in a hairline frame. */
export function Plate(props: PlateProps) {
  const {
    caption,
    credit,
    href,
    ground,
    maxHeight,
    className,
    style,
    children,
    link: A = "a",
    ...others
  } = props;
  const limit = maxHeight ? ({ "--fp-plate-height": maxHeight } as CSSProperties) : undefined;
  const { src, srcSet, sizes, alt, width, height, loading = "lazy", ...rest } = others as Picture;
  const picture = children ?? (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
    />
  );
  return (
    <figure
      {...rest}
      className={cx(styles.root, className)}
      data-ground={ground}
      style={limit ? { ...limit, ...style } : style}
    >
      {href === undefined ? (
        <div className={styles.frame}>{picture}</div>
      ) : (
        <A className={styles.frame} href={href}>
          {picture}
        </A>
      )}
      {(caption || credit) && (
        <figcaption className={styles.caption}>
          {caption}
          {caption && credit && " "}
          {credit && <span className={styles.credit}>{credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}
