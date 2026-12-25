import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./gallery.module.css";

export interface GalleryThumb {
  /** The id of the plate it goes to. */
  id: string;
  src: string;
  /** What the picture shows, in a word or two. */
  alt: string;
}
export interface GalleryProps extends ComponentProps<"div"> {
  /** What the pictures are of, for a screen reader: "Pictures of the bag comb". */
  label: string;
  /** A small version of each picture, to go straight to it. For 3 pictures or more. */
  thumbs?: GalleryThumb[];
  /** A `Plate` for each picture, with an id when there are `thumbs`. */
  children: ReactNode;
}

/** A few pictures of one thing, in a row that scrolls. */
export function Gallery({ label, thumbs, className, children, ...rest }: GalleryProps) {
  return (
    <div {...rest} className={cx(styles.root, className)}>
      <div className={styles.row} role="group" aria-label={label} tabIndex={0}>
        {children}
      </div>
      {thumbs && (
        <ul role="list" className={styles.thumbs} data-fp-gallery="">
          {thumbs.map(({ id, src, alt }) => (
            <li key={id}>
              <a className={styles.thumb} href={`#${id}`}>
                <img src={src} alt={alt} loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
