import { examples } from "../../contract.ts";
import { ThemePicker } from "./theme.tsx";

export default examples([
  {
    name: "System, light or dark",
    about: "System is chosen until the reader says something else.",
    react: <ThemePicker />,
    html: `<fieldset data-fp-theme data-fp-script>
  <legend class="fp-visually-hidden">Theme</legend>
  <div class="fp-segmented" data-variant="underline">
    <label class="fp-segmented-item"><input type="radio" name="fp-theme" value="system" checked>System</label>
    <label class="fp-segmented-item"><input type="radio" name="fp-theme" value="light">Light</label>
    <label class="fp-segmented-item"><input type="radio" name="fp-theme" value="dark">Dark</label>
  </div>
</fieldset>`,
  },
]);
