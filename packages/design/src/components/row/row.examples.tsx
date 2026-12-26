import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { CopyButton } from "../copy/copy.tsx";
import { Input } from "../input/input.tsx";
import { State } from "../state/state.tsx";
import { Row } from "./row.tsx";

export default examples([
  {
    name: "Buttons",
    react: (
      <Row>
        <Button variant="primary">Start printing</Button>
        <Button>Preview</Button>
      </Row>
    ),
    html: `<div class="fp-row">
  <button class="fp-button" data-variant="primary" type="button">Start printing</button>
  <button class="fp-button" type="button">Preview</button>
</div>`,
  },
  {
    name: "A field and its button",
    about: "The field takes the room that is left, up to 20rem.",
    react: (
      <Row>
        <Input aria-label="Add a tag" name="tag" defaultValue="kitchen" />
        <Button>Add</Button>
      </Row>
    ),
    html: `<div class="fp-row">
  <input class="fp-input" type="text" name="tag" value="kitchen" aria-label="Add a tag">
  <button class="fp-button" type="button">Add</button>
</div>`,
  },
  {
    name: "Without frames",
    react: (
      <Row gap="wide">
        <State state="running">In progress</State>
        <State>PLA</State>
        <Button variant="underline">Stop</Button>
      </Row>
    ),
    html: `<div class="fp-row" data-gap="wide">
  <span class="fp-state" data-state="running">In progress</span>
  <span class="fp-state">PLA</span>
  <button class="fp-button" data-variant="underline" type="button">Stop</button>
</div>`,
  },
  {
    name: "With an icon button",
    react: (
      <Row gap="tight">
        <code>#CF6A4C</code>
        <CopyButton variant="icon" value="#CF6A4C">
          Copy the accent
        </CopyButton>
      </Row>
    ),
    html: `<div class="fp-row" data-gap="tight">
  <code>#CF6A4C</code>
  <button class="fp-copy" data-variant="icon" type="button" data-fp-copy="#CF6A4C" data-fp-script>
    <span class="fp-copy-label">Copy the accent</span>
    <span class="fp-copy-done" aria-hidden="true">Copied</span>
  </button>
</div>`,
  },
]);
