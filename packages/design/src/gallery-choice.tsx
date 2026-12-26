"use client";

import {
  createContext,
  type ReactNode,
  use,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

interface Choice {
  /** Radios with the same name are one choice. */
  name: string;
  /** The picture on show from the start. Without it none is chosen, and the CSS shows the first. */
  first?: string | undefined;
  expand: string;
  /** The sets that the choice above the pictures has. */
  sets?: readonly string[];
}
const Choice = createContext<Choice | undefined>(undefined);

function useChoice(component: string): Choice {
  const choice = use(Choice);
  if (!choice)
    throw new Error(
      `${component} has to be inside a Gallery. In an .astro file, use the Gallery for Astro, or write the whole gallery in a .tsx file.`,
    );
  return choice;
}

interface Pictures {
  /** The name of the first picture, when it can be read from outside. */
  first: string | undefined;
  children: ReactNode;
}

/**
 * What all the pictures have in common. A page can draw a `GalleryItem` in a component of its own, so only a context
 * reaches it. Not public.
 */
export function AllPictures({
  label,
  expand,
  sets,
  bar,
  first: now,
  children,
}: Pictures & Pick<Choice, "expand"> & { label: string; sets: readonly string[]; bar: string }) {
  // The label goes in front, for 2 parts of a page that a server draws one by one.
  const name = `${label}${useId()}`;
  // One that comes in front later doesn't take the choice away from the reader.
  const [first] = useState(now);
  useLayoutEffect(() => {
    // The chosen set can go away.
    const radios = [...document.getElementsByName(bar)] as HTMLInputElement[];
    if (radios[0] && !radios.some((radio) => radio.checked)) radios[0].checked = true;
  });
  return <Choice value={{ name, first, expand, sets }}>{children}</Choice>;
}

/** The pictures of one set, which are a choice by themselves. */
export function SetPictures({ set, first: now, children }: Pictures & { set: string }) {
  const { name, expand, sets } = useChoice("GallerySet");
  const [first] = useState(now);
  if (!sets?.includes(set))
    throw new Error(
      `Gallery can't see the GallerySet "${set}". Put it directly inside, and not in a component of your own.`,
    );
  return <Choice value={{ name: `${set}${name}`, first, expand }}>{children}</Choice>;
}

export function ChoiceRadio({ value }: { value: string }) {
  const { name, first } = useChoice("GalleryItem");
  const own = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    // Without a choice the first picture is on show, and a screen reader should hear the same.
    const item = own.current?.closest(".fp-gallery-item:first-child");
    const chosen = ":scope > .fp-gallery-item > .fp-gallery-thumb > input:checked";
    if (item && own.current && !item.parentElement?.querySelector(chosen))
      own.current.checked = true;
  });
  return (
    <input ref={own} type="radio" name={name} value={value} defaultChecked={value === first} />
  );
}

export const ExpandWord = () => useChoice("GalleryItem").expand;
