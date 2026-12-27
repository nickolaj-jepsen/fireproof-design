"use client";

import { useEffect } from "react";
import { marks } from "../marks.ts";
import { run } from "../run.ts";

/** Starts the marks that move to the new current item on the client, once per document. */
export function MarksScript() {
  useEffect(() => run({ marks }), []);
  return null;
}
