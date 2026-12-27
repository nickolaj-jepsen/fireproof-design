"use client";

import { useEffect } from "react";
import { marks } from "../marks.ts";
import { run } from "../run.ts";
import { tabs } from "../tabs.ts";

/** Starts tab behavior on the client, once per document. */
export function TabsScript() {
  useEffect(() => run({ marks, tabs }), []);
  return null;
}
