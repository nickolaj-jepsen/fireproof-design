"use client";

import { useEffect } from "react";
import { start } from "../../scripts/index.ts";

/** Starts the shared scripts. Render it once, anywhere in the layout. */
export function Scripts() {
  useEffect(start, []);
  return null;
}
