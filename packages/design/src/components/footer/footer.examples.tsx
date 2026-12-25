import { examples } from "../../contract.ts";
import { ThemePicker } from "../theme/theme.tsx";
import { Footer } from "./footer.tsx";

export default examples([
  {
    name: "One line",
    about: "Enough for most sites: where the source is, and what this page was built from.",
    react: (
      <Footer>
        <a href="#source">fireproof on GitHub</a>, built from{" "}
        <a href="#commit">
          <code>6a3cf7a</code>
        </a>{" "}
        on Dec 25, 2026.
      </Footer>
    ),
    html: `<footer class="fp-footer">
  <p class="fp-footer-text"><a href="#source">fireproof on GitHub</a>, built from <a href="#commit"><code>6a3cf7a</code></a> on Dec 25, 2026.</p>
</footer>`,
  },
  {
    name: "Links, text and the theme picker",
    about: "In a narrow place the picker goes last.",
    react: (
      <Footer
        links={
          <>
            <a href="#about">About</a>
            <a href="#license">License</a>
            <a href="#feed">RSS feed</a>
          </>
        }
        end={<ThemePicker />}
      >
        The pictures are free to use at home. The parts are CC0, and the code is GPL-3.0.
      </Footer>
    ),
    html: `<footer class="fp-footer">
  <nav class="fp-footer-links" aria-label="Footer">
    <a href="#about">About</a>
    <a href="#license">License</a>
    <a href="#feed">RSS feed</a>
  </nav>
  <p class="fp-footer-text">The pictures are free to use at home. The parts are CC0, and the code is GPL-3.0.</p>
  <div class="fp-footer-end">
    <div class="fp-segmented" role="radiogroup" aria-label="Theme" data-variant="underline" data-fp-theme data-fp-script>
        <label class="fp-segmented-item"><input type="radio" name="fp-theme" value="system" checked>System</label>
        <label class="fp-segmented-item"><input type="radio" name="fp-theme" value="light">Light</label>
        <label class="fp-segmented-item"><input type="radio" name="fp-theme" value="dark">Dark</label>
      </div>
  </div>
</footer>`,
  },
]);
