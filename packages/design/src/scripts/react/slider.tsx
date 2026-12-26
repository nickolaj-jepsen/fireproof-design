"use client";

import { useEffect } from "react";
import { run } from "../run.ts";
import { slider } from "../slider.ts";

/** Starts slider output tracking on the client, once per document. */
export function SliderScript() {
  useEffect(() => run({ slider }), []);
  return null;
}
