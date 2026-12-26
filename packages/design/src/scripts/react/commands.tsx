"use client";

import { useEffect } from "react";
import { commands } from "../commands.ts";
import { run } from "../run.ts";

/** Starts dialog and menu behavior on the client, once per document. */
export function CommandsScript() {
  useEffect(() => run({ commands }), []);
  return null;
}
