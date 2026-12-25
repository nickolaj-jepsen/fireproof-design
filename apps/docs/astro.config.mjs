// @ts-check
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// GitHub Pages serves the site under the name of the repository.
export default defineConfig({
  site: "https://nickolaj-jepsen.github.io",
  base: "/fireproof-design",
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
  integrations: [react()],
});
