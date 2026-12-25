import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { themeInit } from "@fireproofed/design/scripts";
import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
