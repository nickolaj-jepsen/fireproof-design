import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Command } from "../command/command.tsx";
import { Fact, Facts } from "../facts/facts.tsx";
import { FieldActions, FieldGroup } from "../field/field.tsx";
import { Input } from "../input/input.tsx";
import { Notice } from "../notice/notice.tsx";
import { Stack } from "./stack.tsx";

export default examples([
  {
    name: "In a form",
    react: (
      <form action="#saved">
        <Stack>
          <Notice>
            <p>The new name is used from the next print on.</p>
          </Notice>
          <FieldGroup>
            <Input label="Name" name="part" defaultValue="Bag comb" />
            <Input label="Folder" name="folder" defaultValue="parts/bag-comb" />
          </FieldGroup>
          <FieldActions>
            <Button type="submit" variant="primary">
              Save
            </Button>
            <Button type="reset">Undo changes</Button>
          </FieldActions>
        </Stack>
      </form>
    ),
    html: `<form action="#saved">
  <div class="fp-stack">
    <div class="fp-notice">
      <p>The new name is used from the next print on.</p>
    </div>
    <div class="fp-field-group">
      <div class="fp-field">
        <label class="fp-field-label" for="part">Name</label>
        <input class="fp-input" id="part" type="text" name="part" value="Bag comb">
      </div>
      <div class="fp-field">
        <label class="fp-field-label" for="folder">Folder</label>
        <input class="fp-input" id="folder" type="text" name="folder" value="parts/bag-comb">
      </div>
    </div>
    <div class="fp-field-actions">
      <button class="fp-button" data-variant="primary" type="submit">Save</button>
      <button class="fp-button" type="reset">Undo changes</button>
    </div>
  </div>
</form>`,
  },
  {
    name: "Blocks that belong together",
    react: (
      <Stack>
        <Command command="nix run nixpkgs#ember" />
        <Facts>
          <Fact label="Version" mono>
            2.1.0
          </Fact>
          <Fact label="Works on">Linux and macOS</Fact>
        </Facts>
      </Stack>
    ),
    html: `<div class="fp-stack">
  <div class="fp-command">
    <code class="fp-command-text" data-fp-copy-source>nix run <span class="fp-command-word">nixpkgs#<wbr>ember</span></code>
    <button type="button" class="fp-copy" data-fp-copy="" data-fp-script>
      <span class="fp-copy-label">Copy</span>
      <span class="fp-copy-done" aria-hidden="true">Copied</span>
    </button>
  </div>
  <dl class="fp-facts">
    <div><dt>Version</dt><dd data-mono>2.1.0</dd></div>
    <div><dt>Works on</dt><dd>Linux and macOS</dd></div>
  </dl>
</div>`,
  },
]);
