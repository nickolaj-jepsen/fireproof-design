"use client";

import { useEffect } from "react";
import { run } from "../run.ts";
import { theme } from "../theme.ts";

/** Starts theme picker synchronization on the client, once per document. */
export function ThemeScript() {
  useEffect(() => run({ theme }), []);
  return null;
}
