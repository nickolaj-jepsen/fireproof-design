import type { ComponentProps, CSSProperties, ReactNode, RefCallback } from "react";
import { cx, unless } from "../../lib.ts";
import { Scripts } from "../scripts/scripts.tsx";
import styles from "./gallery.module.css";

/** The words of the gallery itself, for another language. */
export interface GalleryWords {
  /** Names the choice between the sets, for a screen reader. */
  sets: string;
  expand: string;
  previous: string;
  next: string;
  /** The button that shows the picture in full size. */
  zoom: string;
  close: string;
  /** `{n} of {all}` */
  count: string;
}

export interface GalleryProps extends ComponentProps<"div"> {
  /** What the pictures are of, for a screen reader: "Pictures of the bag comb". */
  "aria-label": string;
  /** Buttons for the whole gallery, above it at the end. */
  actions?: ReactNode;
  /** `contain` shows the whole picture with space around it. `cover` is for photos of one shape. */
  fit?: "contain" | "cover";
  /** The shape of the small pictures, such as `3 / 2`, and with `cover` of the large one too. Square unless set. */
  ratio?: string;
  /** How tall the large picture is. A little over half the window unless set. */
  height?: string;
  words?: Partial<GalleryWords>;
  /** Called with the name of the picture when the reader picks one. */
  onValueChange?: (name: string) => void;
}

const listen =
  (onValueChange: (name: string) => void): RefCallback<HTMLDivElement> =>
  (root) => {
    if (!root) return undefined;
    const onChange = (event: Event) => {
      const target = event.target;
      if (
        target instanceof HTMLInputElement &&
        target.matches("[data-fp-gallery-thumbs] input[type=radio]")
      )
        onValueChange(target.value);
    };
    root.addEventListener("change", onChange);
    return () => root.removeEventListener("change", onChange);
  };

/** One picture of a thing at a time, with small ones under it to choose from. Put `GalleryItem`s (or `GallerySet`s) inside. */
export function Gallery({
  actions,
  fit,
  ratio,
  height,
  words,
  onValueChange,
  className,
  style,
  children,
  ...rest
}: GalleryProps) {
  const own = {
    ...(ratio && { "--fp-gallery-ratio": ratio }),
    ...(height && { "--fp-gallery-height": height }),
  } as CSSProperties;
  return (
    <div
      role="group"
      {...rest}
      {...(onValueChange && { ref: listen(onValueChange) })}
      className={cx(styles.root, className)}
      style={ratio || height ? { ...own, ...style } : style}
      data-fit={unless("contain", fit)}
      data-fp-gallery=""
      data-fp-words={words ? JSON.stringify(words) : undefined}
      suppressHydrationWarning
    >
      <Scripts />
      {actions && <div className={styles.bar}>{actions}</div>}
      {children}
    </div>
  );
}

export interface GallerySetProps extends ComponentProps<"div"> {
  /** 1 or 2 words. They are in the choice above the pictures. */
  name: string;
  children: ReactNode;
}

/** One named set of pictures inside a `Gallery`. */
export function GallerySet({ name, className, children, ...rest }: GallerySetProps) {
  return (
    <div {...rest} className={cx(styles.set, className)} data-name={name} suppressHydrationWarning>
      {children}
    </div>
  );
}

export interface GalleryItemProps extends ComponentProps<"figure"> {
  /** What it shows, in 1 or 2 words: "Front". It stands under the small picture. */
  name: string;
  /** A sentence about it, under the large picture. The name unless set. */
  caption?: ReactNode;
  /** A small version of the file. The image inside unless set. */
  thumb?: string;
  /** A larger version of the file for the large view, or `false` to turn it off. The image inside unless set. */
  full?: string | false;
  children: ReactNode;
}

/** One picture, video, or drawing inside a `Gallery` or `GallerySet`. */
export function GalleryItem({
  name,
  caption,
  thumb,
  full,
  className,
  children,
  ...rest
}: GalleryItemProps) {
  return (
    <figure
      {...rest}
      className={cx(styles.item, className)}
      data-name={name}
      data-thumb={thumb}
      data-full={full === false ? "false" : full}
      suppressHydrationWarning
    >
      <div className={styles.picture}>{children}</div>
      <figcaption className={styles.caption} suppressHydrationWarning>
        <p>{caption ?? name}</p>
      </figcaption>
    </figure>
  );
}
