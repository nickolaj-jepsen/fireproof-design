import { type ComponentProps, type CSSProperties, type ReactNode, useId } from "react";
import { cx, unless } from "../../lib.ts";
import { Button } from "../button/button.tsx";
import { Segmented } from "../segmented/segmented.tsx";
import { Scripts } from "../scripts/scripts.tsx";
import styles from "./gallery.module.css";

interface Common {
  /** What it shows, in 1 or 2 words: "Front". It stands under the small picture. */
  name: string;
  /** A sentence about it, under the large picture. The name unless set. */
  caption?: ReactNode;
}
interface File {
  src: string;
  /** What the picture shows, for someone who can't see it. */
  alt: string;
  /** A small version of the file. The file itself unless set. */
  thumb?: string;
  /** A larger version of the file, for the large view. The file itself unless set. */
  full?: string;
  picture?: undefined;
}
/** A video, or an image element of your framework, in place of `src`. */
interface Drawn {
  picture: ReactNode;
  /** The small picture. */
  thumb: string;
  /** The address of the file, for the large view. Without it there is none, as for a video. */
  full?: string;
  src?: undefined;
  alt?: undefined;
}
export type GalleryPicture = Common & (File | Drawn);

export interface GallerySet {
  /** 1 or 2 words. They are in the choice above the pictures. */
  name: string;
  pictures: readonly GalleryPicture[];
}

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
const WORDS: GalleryWords = {
  sets: "Show",
  expand: "Expand",
  previous: "Previous picture",
  next: "Next picture",
  zoom: "Full size",
  close: "Close",
  count: "{n} of {all}",
};

interface Own extends Omit<ComponentProps<"div">, "children"> {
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
}
export type GalleryProps = Own &
  (
    | { /** The best one first. */ pictures: readonly GalleryPicture[]; sets?: undefined }
    | {
        /** Up to 6 sets, with a choice between them. */ sets: readonly GallerySet[];
        pictures?: undefined;
      }
  );

/** One picture of a thing at a time, with small ones under it to choose from. */
export function Gallery({
  "aria-label": label,
  pictures,
  sets = [{ name: label, pictures: pictures ?? [] }],
  actions,
  fit,
  ratio,
  height,
  words,
  className,
  style,
  ...rest
}: GalleryProps) {
  // The label goes in front: 2 parts of a page that a server draws one by one can count to the same number.
  const id = `${label}${useId()}`;
  const say = { ...WORDS, ...words };
  const own = {
    ...(ratio && { "--fp-gallery-ratio": ratio }),
    ...(height && { "--fp-gallery-height": height }),
  } as CSSProperties;
  return (
    <div
      role="group"
      aria-label={label}
      {...rest}
      className={cx(styles.root, className)}
      style={ratio || height ? { ...own, ...style } : style}
      data-fit={unless("contain", fit)}
      data-fp-gallery=""
    >
      <Scripts />
      {(sets.length > 1 || actions) && (
        <div className={styles.bar}>
          {sets.length > 1 && (
            <Segmented aria-label={say.sets} name={id} options={sets.map((set) => set.name)} />
          )}
          {actions}
        </div>
      )}
      {sets.map((set, s) => (
        <div key={set.name} className={styles.set}>
          {set.pictures.map((p, i) => {
            const full = p.full ?? p.src;
            return (
              <div key={p.name} className={styles.item}>
                <div className={styles.picture}>
                  {p.picture ?? (
                    <img
                      src={p.src}
                      alt={p.alt}
                      loading={s === 0 && i === 0 ? "eager" : "lazy"}
                      suppressHydrationWarning
                    />
                  )}
                </div>
                <div className={styles.caption}>
                  <p>{p.caption ?? p.name}</p>
                  {full !== undefined && (
                    <Button variant="underline" icon="expand" href={full} data-fp-gallery-expand="">
                      {say.expand}
                    </Button>
                  )}
                </div>
                {set.pictures.length > 1 && (
                  <label className={styles.thumb}>
                    <input
                      type="radio"
                      name={`${id}-${s}`}
                      value={p.name}
                      defaultChecked={i === 0}
                    />
                    <img src={p.thumb ?? p.src} alt="" loading="lazy" suppressHydrationWarning />
                    <span>{p.name}</span>
                  </label>
                )}
              </div>
            );
          })}
        </div>
      ))}
      {/* The script writes to all of this, maybe before React gets here. */}
      <dialog className={styles.view} aria-label={label} suppressHydrationWarning>
        <div className={styles.head}>
          <p suppressHydrationWarning>{""}</p>
          <p
            className={styles.count}
            data-fp-gallery-count={unless(WORDS.count, say.count) ?? ""}
            suppressHydrationWarning
          >
            {""}
          </p>
          <Button
            variant="icon"
            icon="zoom"
            title={say.zoom}
            aria-pressed={false}
            data-fp-gallery-zoom=""
            suppressHydrationWarning
          >
            {say.zoom}
          </Button>
          <Button
            variant="icon"
            icon="arrow-left"
            title={say.previous}
            data-fp-gallery-step="-1"
            suppressHydrationWarning
          >
            {say.previous}
          </Button>
          <Button
            variant="icon"
            icon="arrow-right"
            title={say.next}
            data-fp-gallery-step="1"
            suppressHydrationWarning
          >
            {say.next}
          </Button>
          <form method="dialog">
            <Button type="submit" variant="icon" icon="close" title={say.close}>
              {say.close}
            </Button>
          </form>
        </div>
        <div className={styles.large} suppressHydrationWarning>
          <img alt="" suppressHydrationWarning />
        </div>
      </dialog>
    </div>
  );
}
