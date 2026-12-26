import {
  Children,
  type ComponentProps,
  type CSSProperties,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useId,
} from "react";
import { AllPictures, ChoiceRadio, ExpandWord, SetPictures } from "../../gallery-choice.tsx";
import { cx, unless } from "../../lib.ts";
import { Button } from "../button/button.tsx";
import { GalleryScript } from "../../scripts/react/gallery.tsx";
import { Segmented } from "../segmented/segmented.tsx";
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

type Given = ReactElement<{
  name?: string;
  src?: unknown;
  poster?: string;
  children?: ReactNode;
}>;
/** The elements that a page put inside, also those in a list or a fragment. */
const inside = (children: ReactNode): Given[] =>
  Children.toArray(children).flatMap((child) => {
    if (!isValidElement<Given["props"]>(child)) return [];
    return child.type === Fragment ? inside(child.props.children) : [child];
  });
/** The first one can be in a component of the page, which only the browser sees the inside of. */
const firstOf = (children: ReactNode): string | undefined => {
  const [one] = inside(children);
  return one?.type === GalleryItem ? one.props.name : undefined;
};

/** The address in an `img`, or in what draws one, such as the `Image` of Next.js. A video has a still. */
function fileIn(children: ReactNode): { src?: string; still?: string } {
  for (const { type, props } of inside(children)) {
    if (type === "video") return props.poster ? { still: props.poster } : {};
    // Any component can have a `src`, such as a 3D view. Only one that draws a picture has an `alt` as well.
    if (type === "img" || (typeof type !== "string" && "alt" in props)) {
      // An import of Next.js is an object.
      const { src } = Object(props.src) as { src?: unknown };
      const address = typeof props.src === "string" ? props.src : src;
      if (typeof address === "string") return { src: address };
    }
    const found = fileIn(props.children);
    if (found.src ?? found.still) return found;
  }
  return {};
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

/** One picture of a thing at a time, with small ones under it to choose from. Put `GalleryItem`s (or `GallerySet`s) inside. */
export function Gallery({
  "aria-label": label,
  actions,
  fit,
  ratio,
  height,
  words,
  onValueChange,
  onChange,
  className,
  style,
  children,
  ...rest
}: GalleryProps) {
  // The label goes in front: 2 parts of a page that a server draws one by one can count to the same number.
  const id = `${label}${useId()}`;
  const sets = inside(children).flatMap(({ type, props }) =>
    type === GallerySet && props.name ? [props.name] : [],
  );
  const own = {
    ...(ratio && { "--fp-gallery-ratio": ratio }),
    ...(height && { "--fp-gallery-height": height }),
  } as CSSProperties;
  const listen: ComponentProps<"div">["onChange"] = (event) => {
    onChange?.(event);
    const { target } = event;
    if (target instanceof HTMLInputElement && target.parentElement?.matches(`.${styles.thumb}`))
      onValueChange?.(target.value);
  };
  return (
    <div
      role="group"
      aria-label={label}
      {...rest}
      {...((onValueChange ?? onChange) && { onChange: listen })}
      className={cx(styles.root, className)}
      style={ratio || height ? { ...own, ...style } : style}
      data-fit={unless("contain", fit)}
      data-fp-gallery=""
      data-fp-gallery-words={words && JSON.stringify(words)}
    >
      <GalleryScript />
      {(sets.length > 1 || actions) && (
        <div className={styles.bar}>
          {sets.length > 1 && (
            <Segmented aria-label={words?.sets ?? "Show"} name={id} options={sets} />
          )}
          {actions}
        </div>
      )}
      <AllPictures
        label={label}
        expand={words?.expand ?? "Expand"}
        sets={sets}
        bar={id}
        first={firstOf(children)}
      >
        {sets.length ? children : <div className={styles.set}>{children}</div>}
      </AllPictures>
    </div>
  );
}

export interface GallerySetProps extends ComponentProps<"div"> {
  /** 1 or 2 words. They are in the choice above the pictures. */
  name: string;
  children: ReactNode;
}

/** One named set of pictures, directly inside a `Gallery`. */
export function GallerySet({ name, className, children, ...rest }: GallerySetProps) {
  return (
    <div {...rest} className={cx(styles.set, className)}>
      <SetPictures set={name} first={firstOf(children)}>
        {children}
      </SetPictures>
    </div>
  );
}

export interface GalleryItemProps extends ComponentProps<"div"> {
  /** What it shows, in 1 or 2 words: "Front". It stands under the small picture. */
  name: string;
  /** A sentence about it, under the large picture. The name unless set. */
  caption?: ReactNode;
  /** The address of a small version. The `src` of the picture inside unless set, or the `poster` of a video. */
  thumb?: string;
  /** The address of a larger version, or `false` for no large view. The `src` of the picture inside unless set. */
  full?: string | false;
  children: ReactNode;
}

/** One picture, video, or anything else that takes its place, inside a `Gallery` or `GallerySet`. */
export function GalleryItem({
  name,
  caption,
  thumb,
  full,
  className,
  children,
  ...rest
}: GalleryItemProps) {
  const { src, still } = fileIn(children);
  const small = thumb ?? src ?? still;
  const large = full ?? src;
  return (
    <div {...rest} className={cx(styles.item, className)}>
      <div className={styles.picture}>{children}</div>
      <div className={styles.caption}>
        <p>{caption ?? name}</p>
        {large && (
          <Button variant="underline" icon="expand" href={large} data-fp-gallery-expand="">
            <ExpandWord />
          </Button>
        )}
      </div>
      <label className={styles.thumb}>
        <ChoiceRadio value={name} />
        {small && <img src={small} alt="" loading="lazy" suppressHydrationWarning />}
        <span>{name}</span>
      </label>
    </div>
  );
}
