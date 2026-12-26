"use client";

import { useEffect } from "react";
import { start } from "../../scripts/index.ts";

/** Starts the shared scripts. The components that need them draw it themselves, and it only works once. */
export function Scripts() {
  useEffect(start, []);
  return null;
}
