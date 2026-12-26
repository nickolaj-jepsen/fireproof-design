"use client";

import { useEffect } from "react";
import { copy } from "../copy.ts";
import { run } from "../run.ts";
import { listen } from "../say.ts";

/** Starts copy button behavior on the client, once per document. */
export function CopyScript() {
  useEffect(() => run({ listen, copy }), []);
  return null;
}
