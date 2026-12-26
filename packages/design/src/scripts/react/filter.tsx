"use client";

import { useEffect } from "react";
import { filter } from "../filter.ts";
import { run } from "../run.ts";
import { listen } from "../say.ts";

/** Starts list filter behavior on the client, once per document. */
export function FilterScript() {
  useEffect(() => run({ listen, filter }), []);
  return null;
}
