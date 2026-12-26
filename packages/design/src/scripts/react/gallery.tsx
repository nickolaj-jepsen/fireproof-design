"use client";

import { useEffect } from "react";
import { gallery } from "../gallery.ts";
import { run } from "../run.ts";
import { listen } from "../say.ts";

/** Starts gallery lightbox and swipe behavior on the client, once per document. */
export function GalleryScript() {
  useEffect(() => run({ listen, gallery }), []);
  return null;
}
