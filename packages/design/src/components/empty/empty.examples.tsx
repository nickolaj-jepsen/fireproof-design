import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Empty } from "./empty.tsx";

export default examples([
  {
    name: "Nothing yet",
    about: "The words say how to start, so it needs no button.",
    react: (
      <Empty title="No wallpapers saved yet">Choose Save on any wallpaper to keep it here.</Empty>
    ),
    html: `<div class="fp-empty">
  <p class="fp-empty-title">No wallpapers saved yet</p>
  <p class="fp-empty-text">Choose Save on any wallpaper to keep it here.</p>
</div>`,
  },
  {
    name: "With a way to start",
    react: (
      <Empty
        title="No projects yet"
        actions={
          <Button variant="underline" icon="plus">
            Add a project
          </Button>
        }
      >
        A project is a folder on this computer. Agents can only change files in the ones you add.
      </Empty>
    ),
    html: `<div class="fp-empty">
  <p class="fp-empty-title">No projects yet</p>
  <p class="fp-empty-text">A project is a folder on this computer. Agents can only change files in the ones you add.</p>
  <div class="fp-empty-actions">
    <button type="button" class="fp-button" data-variant="underline"><span class="fp-icon" data-icon="plus"></span>Add a project</button>
  </div>
</div>`,
  },
  {
    name: "All done",
    about: "Good news takes one line.",
    react: <Empty title="Nothing to review" />,
    html: `<div class="fp-empty">
  <p class="fp-empty-title">Nothing to review</p>
</div>`,
  },
]);
