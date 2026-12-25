import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Field } from "../field/field.tsx";
import { Input } from "../input/input.tsx";
import { Dialog, DialogActions, DialogBody } from "./dialog.tsx";

export default examples([
  {
    name: "A question",
    about:
      'The button repeats the verb. `method="dialog"` closes the dialog, and the `value` of the button tells the page which one it was.',
    react: (
      <>
        <Button command="show-modal" commandfor="delete">
          Delete 3 recordings
        </Button>
        <Dialog id="delete" title="Delete 3 recordings?">
          <form method="dialog">
            <DialogBody>
              <p>This cannot be undone.</p>
            </DialogBody>
            <DialogActions>
              <Button type="submit" variant="primary" value="delete">
                Delete recordings
              </Button>
              <Button command="close" commandfor="delete">
                Keep them
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </>
    ),
    html: `<button type="button" class="fp-button" command="show-modal" commandfor="delete">Delete 3 recordings</button>
<dialog class="fp-dialog" id="delete" aria-labelledby="delete-title">
  <div class="fp-dialog-head">
    <h2 class="fp-dialog-title" id="delete-title">Delete 3 recordings?</h2>
    <button type="button" class="fp-button" data-variant="icon" title="Close" command="close" commandfor="delete"><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Close</span></button>
  </div>
  <form method="dialog">
    <div class="fp-dialog-body">
      <p>This cannot be undone.</p>
    </div>
    <div class="fp-dialog-actions">
      <button type="submit" class="fp-button" data-variant="primary" value="delete">Delete recordings</button>
      <button type="button" class="fp-button" command="close" commandfor="delete">Keep them</button>
    </div>
  </form>
</dialog>`,
  },
  {
    name: "A short form",
    about: "`autofocus` puts the reader in the field. Without it they start on the close button.",
    react: (
      <>
        <Button command="show-modal" commandfor="rename">
          Rename
        </Button>
        <Dialog id="rename" title="Rename the theme">
          <form method="dialog">
            <DialogBody>
              <Field id="theme-name" label="Name">
                <Input id="theme-name" name="name" defaultValue="Fjord" autoFocus />
              </Field>
            </DialogBody>
            <DialogActions>
              <Button type="submit" variant="primary" value="rename">
                Rename
              </Button>
              <Button command="close" commandfor="rename">
                Cancel
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </>
    ),
    html: `<button type="button" class="fp-button" command="show-modal" commandfor="rename">Rename</button>
<dialog class="fp-dialog" id="rename" aria-labelledby="rename-title">
  <div class="fp-dialog-head">
    <h2 class="fp-dialog-title" id="rename-title">Rename the theme</h2>
    <button type="button" class="fp-button" data-variant="icon" title="Close" command="close" commandfor="rename"><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Close</span></button>
  </div>
  <form method="dialog">
    <div class="fp-dialog-body">
      <div class="fp-field">
        <label class="fp-field-label" for="theme-name">Name</label>
        <input class="fp-input" id="theme-name" name="name" type="text" value="Fjord" autofocus>
      </div>
    </div>
    <div class="fp-dialog-actions">
      <button type="submit" class="fp-button" data-variant="primary" value="rename">Rename</button>
      <button type="button" class="fp-button" command="close" commandfor="rename">Cancel</button>
    </div>
  </form>
</dialog>`,
  },
  {
    name: "Something to read",
    about:
      'Nothing can be lost, so `closedby="any"` lets a click beside it close it. The body can be longer than the screen, so it has `tabindex="0"`.',
    react: (
      <>
        <Button variant="underline" command="show-modal" commandfor="settings-used">
          Print settings
        </Button>
        <Dialog id="settings-used" title="How the bag comb was printed" closedby="any">
          <DialogBody tabIndex={0}>
            <p>
              Printed in PETG at 240 °C, with 0.2 mm layers and 4 walls. The hooks carry the weight,
              so the walls matter more than the infill.
            </p>
            <p>
              Lay it on its back. The slots then need no support, and the layers run along the hooks
              instead of across them.
            </p>
            <p>
              The first layer is 0.25 mm and slow. PETG sticks to a smooth plate harder than you
              want, so use a textured one or a thin coat of glue.
            </p>
            <p>A full comb takes 1 hour and 50 minutes, and 40 g of plastic.</p>
          </DialogBody>
        </Dialog>
      </>
    ),
    html: `<button type="button" class="fp-button" data-variant="underline" command="show-modal" commandfor="settings-used">Print settings</button>
<dialog class="fp-dialog" id="settings-used" aria-labelledby="settings-used-title" closedby="any">
  <div class="fp-dialog-head">
    <h2 class="fp-dialog-title" id="settings-used-title">How the bag comb was printed</h2>
    <button type="button" class="fp-button" data-variant="icon" title="Close" command="close" commandfor="settings-used"><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Close</span></button>
  </div>
  <div class="fp-dialog-body" tabindex="0">
    <p>Printed in PETG at 240 °C, with 0.2 mm layers and 4 walls. The hooks carry the weight, so the walls matter more than the infill.</p>
    <p>Lay it on its back. The slots then need no support, and the layers run along the hooks instead of across them.</p>
    <p>The first layer is 0.25 mm and slow. PETG sticks to a smooth plate harder than you want, so use a textured one or a thin coat of glue.</p>
    <p>A full comb takes 1 hour and 50 minutes, and 40 g of plastic.</p>
  </div>
</dialog>`,
  },
  {
    name: "Drawn in place",
    about: "Only to show it here. On a page, let a button open it.",
    react: (
      <Dialog
        id="install"
        title="Install spellfix for all projects?"
        open
        style={{ position: "static", margin: 0 }}
      >
        <DialogBody>
          <p>
            It reads every message before you send it. You can turn it off for one project at a
            time.
          </p>
        </DialogBody>
        <DialogActions>
          <Button variant="primary">Install</Button>
          <Button command="close" commandfor="install">
            Not now
          </Button>
        </DialogActions>
      </Dialog>
    ),
    html: `<dialog class="fp-dialog" id="install" aria-labelledby="install-title" open style="position:static;margin:0">
  <div class="fp-dialog-head">
    <h2 class="fp-dialog-title" id="install-title">Install spellfix for all projects?</h2>
    <button type="button" class="fp-button" data-variant="icon" title="Close" command="close" commandfor="install"><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Close</span></button>
  </div>
  <div class="fp-dialog-body">
    <p>It reads every message before you send it. You can turn it off for one project at a time.</p>
  </div>
  <div class="fp-dialog-actions">
    <button type="button" class="fp-button" data-variant="primary">Install</button>
    <button type="button" class="fp-button" command="close" commandfor="install">Not now</button>
  </div>
</dialog>`,
  },
]);
