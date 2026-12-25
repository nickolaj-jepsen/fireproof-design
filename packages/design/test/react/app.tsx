import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { cases, say } from "./cases.tsx";

const Page = cases[location.pathname] ?? (() => null);
const root = document.querySelector("#root") as HTMLElement;
const page = (
  <StrictMode>
    <Page />
  </StrictMode>
);
const onRecoverableError = (error: unknown) => say(`React: ${String(error)}`);
if (root.childElementCount) {
  // The scripts are started by hand here, as if this part of the page came late.
  const { start } = await import("@fireproofed/design/scripts");
  start();
  Object.assign(window, { hydrate: () => hydrateRoot(root, page, { onRecoverableError }) });
} else createRoot(root, { onRecoverableError }).render(page);
