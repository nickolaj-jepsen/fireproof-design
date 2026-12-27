"use client";

import { useEffect } from "react";
import { contents } from "../contents.ts";
import { marks } from "../marks.ts";
import { run } from "../run.ts";

/** Starts table-of-contents tracking on the client, once per document. */
export function ContentsScript() {
  useEffect(() => run({ contents, marks }), []);
  return null;
}
