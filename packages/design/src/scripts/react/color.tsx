"use client";

import { useEffect } from "react";
import { color } from "../color.ts";
import { run } from "../run.ts";

/** Starts what keeps a color field and its swatch in step on the client, once per document. */
export function ColorScript() {
  useEffect(() => run({ color }), []);
  return null;
}
