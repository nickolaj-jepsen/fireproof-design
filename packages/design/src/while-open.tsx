"use client";

import { type ReactNode, useEffect, useState } from "react";

/**
 * What is in a dialog, while it is open and a moment longer: a submit button can close the dialog as well, and the
 * browser sends a form only when it is still on the page. Not public.
 */
export function WhileOpen({ open, children }: { open: boolean; children: ReactNode }) {
  const [drawn, setDrawn] = useState(open);
  if (open && !drawn) setDrawn(true);
  useEffect(() => {
    if (open) return undefined;
    const late = setTimeout(() => setDrawn(false));
    return () => clearTimeout(late);
  }, [open]);
  return drawn ? children : null;
}
