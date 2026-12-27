"use client";

import { memo, type ReactNode, useEffect, useState } from "react";

/**
 * What a dialog says, as it was when it closed. It fades out, and by then the state behind it is often gone:
 * "Delete undefined?". Not public.
 */
export const AsItWas = memo(
  ({ children }: { open: boolean; children: ReactNode }) => children,
  (_, { open }) => !open,
);

/**
 * What is in a dialog, while it is open and until it has faded out. Also where nothing fades it stays a moment longer: a
 * submit button can close the dialog as well, and the browser sends a form only when it is still on the page. Not public.
 */
export function WhileOpen({
  open,
  dialog,
  children,
}: {
  open: boolean;
  /** The id of the dialog. */
  dialog: string;
  children: ReactNode;
}) {
  const [now, setNow] = useState({ open, drawn: open, times: 0 });
  // One that opens again before it has faded out starts afresh as well.
  if (open !== now.open) setNow({ open, drawn: true, times: now.times + Number(open) });
  useEffect(() => {
    if (open) return undefined;
    let again = false;
    const late = setTimeout(async () => {
      const fades = document.getElementById(dialog)?.getAnimations() ?? [];
      await Promise.allSettled(fades.map(({ finished }) => finished));
      if (!again) setNow((last) => ({ ...last, drawn: false }));
    });
    return () => {
      again = true;
      clearTimeout(late);
    };
  }, [open, dialog]);
  return now.drawn ? (
    <AsItWas key={now.times} open={open}>
      {children}
    </AsItWas>
  ) : null;
}
