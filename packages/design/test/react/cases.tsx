/** Small pages that use the components as an app would, with state of their own. */
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogBody,
  Field,
  Filter,
  FilterNone,
  Gallery,
  Input,
  List,
  ListRow,
  matches,
  Menu,
  MenuItem,
  RadioGroup,
  Segmented,
  Select,
  Slider,
  Switch,
  Tabs,
  Textarea,
} from "@fireproofed/design/react";
import { type ComponentType, useActionState, useRef, useState } from "react";

declare global {
  // What happened, for the tests to read.
  var said: string[];
}
export const say = (text: string): void => void (globalThis.said ??= []).push(text);

function Dialogs() {
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [drawn, setDrawn] = useState(0);
  const own = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Rename</Button>
      <Dialog
        title="Rename it"
        open={open}
        ref={own}
        onClose={(event) => {
          say(`closed by "${event.currentTarget.returnValue}", ${own.current?.tagName}`);
          setOpen(false);
        }}
      >
        <form method="dialog">
          <DialogBody>
            <Input name="to" label="New name" />
          </DialogBody>
          <DialogActions>
            <Button type="submit" value="rename" variant="primary">
              Save
            </Button>
            <Button onClick={() => setDrawn(drawn + 1)}>Draw again, {drawn}</Button>
            <Button onClick={() => setInner(true)}>Ask</Button>
            <Button onClick={() => setOpen(false)}>Set state</Button>
          </DialogActions>
        </form>
        <Dialog
          title="Sure?"
          open={inner}
          onClose={() => {
            say("inner closed");
            setInner(false);
          }}
        >
          <p>It is used in 3 places.</p>
        </Dialog>
      </Dialog>

      <Button onClick={() => setMounted(true)}>Mount</Button>
      {mounted && (
        <Dialog title="Mounted" open onClose={() => setMounted(false)}>
          <Button onClick={() => setMounted(false)}>Unmount</Button>
        </Dialog>
      )}

      <Button command="show-modal" commandfor="by-id">
        By id
      </Button>
      <Dialog
        id="by-id"
        title="By id"
        onClose={(event) => say(`by id: "${event.currentTarget.returnValue}"`)}
      >
        <form method="dialog">
          <Button type="submit" value="yes">
            Yes
          </Button>
        </form>
        <a href="#elsewhere">Elsewhere</a>
      </Dialog>
    </>
  );
}

function Menus() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Menu id="actions" label="Actions">
        <MenuItem onClick={() => setOpen(true)}>Rename</MenuItem>
        <MenuItem href="#log">Log</MenuItem>
        <MenuItem aria-disabled="true">Delete</MenuItem>
      </Menu>
      <Dialog title="Rename it" open={open} onClose={() => setOpen(false)}>
        <Input name="to" label="New name" />
      </Dialog>
    </>
  );
}

const SIZES = ["s", "m", "l"] as const;
type Size = (typeof SIZES)[number];

function Held() {
  const [select, setSelect] = useState<Size>("s");
  const [segment, setSegment] = useState<Size>("s");
  const [radio, setRadio] = useState<Size>("s");
  const [slider, setSlider] = useState(10);
  const [check, setCheck] = useState(false);
  const [flip, setFlip] = useState(false);
  const [, action] = useActionState((_: null, form: FormData) => {
    say(JSON.stringify(Object.fromEntries(form)));
    return null;
  }, null);
  return (
    <form action={action}>
      <Select
        name="select"
        label="Select"
        options={SIZES}
        value={select}
        onValueChange={setSelect}
      />
      <Segmented
        name="segment"
        label="Segmented"
        options={SIZES}
        value={segment}
        onValueChange={setSegment}
      />
      <RadioGroup
        name="radio"
        label="Radio"
        options={SIZES}
        value={radio}
        onValueChange={setRadio}
      />
      <Slider name="slider" label="Slider" unit="%" value={slider} onValueChange={setSlider} />
      <Checkbox name="check" checked={check} onChange={(e) => setCheck(e.currentTarget.checked)}>
        Check
      </Checkbox>
      <Switch name="flip" checked={flip} onChange={(e) => setFlip(e.currentTarget.checked)}>
        Flip
      </Switch>
      <Button type="submit">Send</Button>
      <Button type="reset">Reset</Button>
    </form>
  );
}

interface Sent {
  text?: string;
  long?: string;
  select?: Size;
  segment?: Size;
  error?: string;
}
function Free() {
  const [sent, action] = useActionState(
    (_: Sent, form: FormData): Sent => ({ ...Object.fromEntries(form), error: "Too short." }),
    {},
  );
  return (
    <form action={action}>
      <Input
        name="text"
        label="Text"
        hint="A few words."
        error={sent.error}
        defaultValue={sent.text}
      />
      <Textarea name="long" label="Long" defaultValue={sent.long} />
      <Select name="select" label="Select" options={SIZES} defaultValue={sent.select} />
      <Segmented name="segment" label="Segmented" options={SIZES} defaultValue={sent.segment} />
      <Field label="Color" hint="Any." error={sent.error}>
        {(control) => <input type="color" name="color" {...control} />}
      </Field>
      <Button type="submit">Send</Button>
    </form>
  );
}

const PARTS = ["Bag comb", "Cable clip", "Lamp foot", "Drawer divider"];
function Search() {
  const [search, setSearch] = useState("");
  const [own, setOwn] = useState("");
  const shown = PARTS.filter((part) => matches(search, part));
  return (
    <>
      <Filter
        things="parts"
        value={search}
        onValueChange={setSearch}
        shown={shown.length}
        all={PARTS.length}
        slash
      />
      <List id="held">
        {shown.map((part) => (
          <ListRow key={part} name={part} />
        ))}
      </List>
      <Filter
        things="notes"
        value={own}
        onValueChange={setOwn}
        shown={0}
        all={0}
        none={own === "x" ? false : <p>Nothing here.</p>}
      />
      {own === "x" && <FilterNone things="notes" term={own} onClear={() => setOwn("")} />}
    </>
  );
}

/** The browser holds these, and the page only listens. */
function Heard() {
  return (
    <div onClick={(event) => event.stopPropagation()}>
      <Filter
        things="clips"
        list="clips"
        onChange={(e) => say(`search "${e.currentTarget.value}"`)}
      />
      <List id="clips">
        {PARTS.map((part) => (
          <ListRow key={part} name={part} hidden={part === "Lamp foot"} />
        ))}
      </List>
      <div onChange={(event) => say(`picture ${(event.target as HTMLInputElement).value}`)}>
        <Gallery
          aria-label="Pictures"
          pictures={["Front", "Side", "Back"].map((name) => ({
            name,
            src: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='9' height='9'/>",
            alt: `The ${name.toLowerCase()}`,
          }))}
        />
      </div>
    </div>
  );
}

function InTabs() {
  const [open, setOpen] = useState("npm");
  const tabs = ["npm", "pnpm", "yarn"].map((id) => ({ id, label: id, content: `Use ${id}.` }));
  return (
    <>
      <Tabs aria-label="Install with" tabs={tabs} value={open} onValueChange={setOpen} />
      <Button onClick={() => setOpen("yarn")}>Yarn, please</Button>
    </>
  );
}

/** Drawn on a server first. The shared scripts have changed it before React gets there. */
function Late() {
  const [n, setN] = useState(0);
  return (
    <>
      <Filter things="parts" list="late" defaultValue="comb" />
      <List id="late">
        {PARTS.map((part) => (
          <ListRow key={part} name={part} />
        ))}
      </List>
      <Tabs
        aria-label="Install with"
        tabs={["a", "b"].map((id) => ({ id, label: id, content: `Panel ${id}` }))}
      />
      <Slider name="infill" label="Infill" unit="%" defaultValue={15} />
      <Button onClick={() => setN(n + 1)}>Drawn {n}</Button>
    </>
  );
}

export const cases: Record<string, ComponentType> = {
  "/dialogs": Dialogs,
  "/menus": Menus,
  "/held": Held,
  "/free": Free,
  "/search": Search,
  "/heard": Heard,
  "/tabs": InTabs,
  "/late": Late,
};
