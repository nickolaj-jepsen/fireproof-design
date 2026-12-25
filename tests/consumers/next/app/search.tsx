"use client";

import { matches, Segmented } from "@fireproofed/design/react";
import { useState } from "react";

const SIZES = ["2K", "4K"] as const;

export function Search() {
  const [size, setSize] = useState<(typeof SIZES)[number]>("4K");
  return (
    <>
      <Segmented aria-label="Size" options={SIZES} value={size} onValueChange={setSize} />
      <p>{matches("k", size) && `It is ${size}.`}</p>
    </>
  );
}
