/** Small pages that use the components as an app would, with state of their own. */
import {
  Button,
  Checkbox,
  ColorInput,
  Dialog,
  Field,
  Filter,
  Gallery,
  GalleryItem,
  GallerySet,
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
  Tab,
  Tabs,
  Textarea,
} from "@fireproofed/design/react";
import {
  Activity,
  type ComponentType,
  Suspense,
  use,
  useActionState,
  useRef,
  useState,
} from "react";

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
        form
        onClose={(event) => {
          say(`closed by "${event.currentTarget.returnValue}", ${own.current?.tagName}`);
          setOpen(false);
        }}
        actions={
          <>
            <Button type="submit" value="rename" variant="primary">
              Save
            </Button>
            <Button onClick={() => setDrawn(drawn + 1)}>Draw again, {drawn}</Button>
            <Button onClick={() => setInner(true)}>Ask</Button>
            <Button onClick={() => setOpen(false)}>Set state</Button>
          </>
        }
      >
        <Input name="to" label="New name" />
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
      <Menu label="Actions">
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
  const [color, setColor] = useState("#CF6A4C");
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
      <ColorInput name="color" label="Accent" value={color} onValueChange={setColor} />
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

const FIRST = { select: "s", segment: "s", radio: "s", check: false, flip: false } as const;
interface Choices {
  select: Size;
  segment: Size;
  radio: Size | null;
  check: boolean;
  flip: boolean;
}
/** A form that a reset puts back by state, and controls that need no id. */
function Reset() {
  const [at, setAt] = useState<Choices>({ ...FIRST, radio: null });
  const [quality, setQuality] = useState<Size>("s");
  const refs = useRef(0);
  const put = (part: Partial<Choices>) => setAt((now) => ({ ...now, ...part }));
  const counted = useRef((box: HTMLInputElement | null) => void (box && (refs.current += 1)));
  return (
    <>
      <form
        onReset={() => {
          say(`refs: ${refs.current}`);
          setAt(FIRST);
        }}
      >
        <Select
          name="select"
          label="Select"
          options={SIZES}
          value={at.select}
          onValueChange={(select) => put({ select })}
        />
        <Segmented
          name="segment"
          label="Segmented"
          options={SIZES}
          value={at.segment}
          onValueChange={(segment) => put({ segment })}
        />
        <RadioGroup
          name="radio"
          label="Radio"
          options={SIZES}
          value={at.radio}
          onValueChange={(radio) => put({ radio })}
        />
        <Checkbox
          ref={counted.current}
          name="check"
          checked={at.check}
          onChange={(e) => put({ check: e.currentTarget.checked })}
        >
          Check
        </Checkbox>
        <Switch
          name="flip"
          checked={at.flip}
          onChange={(e) => put({ flip: e.currentTarget.checked })}
        >
          Flip
        </Switch>
        <Button type="reset">Reset</Button>
      </form>
      <Checkbox checked={false} indeterminate onChange={() => say("asked")}>
        All of them
      </Checkbox>
      <Slider aria-label="Volume" unit="%" defaultValue={20} />
      <Select
        label="Quality"
        options={SIZES}
        defaultValue={quality}
        onValueChange={(size) => setQuality(size)}
      />
    </>
  );
}

/** Its options and its default come from what was saved, and can be anything. */
function Saved() {
  const [options, setOptions] = useState(["draft", "fine"]);
  const [start, setStart] = useState<string | undefined>("sold");
  return (
    <form>
      <Select
        name="quality"
        label="Quality"
        options={options}
        defaultValue={start}
        onValueChange={(value) => say(value)}
      />
      <Button onClick={() => setOptions(["normal", "fine"])}>Other options</Button>
      <Button onClick={() => setStart("fine")}>Fine</Button>
      <Button onClick={() => setStart(undefined)}>None</Button>
      <Button onClick={() => setOptions([...options])}>Draw again</Button>
    </form>
  );
}

let load: () => void;
const loaded = new Promise<string>((resolve) => (load = () => resolve("It has come.")));
const Slow = () => <p>{use(loaded)}</p>;

/** Dialogs that React moves, hides, or draws for another thing. */
/** What it asks about is gone from the state the moment it closes. */
function Gone() {
  const [file, setFile] = useState<{ name: string }>();
  return (
    <>
      <Button onClick={() => setFile({ name: "ember.toml" })}>Ask</Button>
      <Dialog
        title={`Delete ${file?.name}?`}
        open={!!file}
        onClose={() => setFile(undefined)}
        actions={<Button onClick={() => setFile(undefined)}>Keep {file?.name}</Button>}
      >
        <Input name="why" label="Why" />
      </Dialog>
    </>
  );
}

function Moved() {
  const [names, setNames] = useState(["Ann", "Bo"]);
  const [asked, setAsked] = useState<string>();
  const [away, setAway] = useState(false);
  const [route, setRoute] = useState(false);
  return (
    <>
      <Activity mode={away ? "hidden" : "visible"}>
        {names.map((name) => (
          <div key={name}>
            <Button onClick={() => setAsked(name)}>Rename {name}</Button>
            <Dialog
              title={`Rename ${name}`}
              open={asked === name}
              onClose={() => {
                say(`closed ${name}`);
                setAsked(undefined);
              }}
            >
              <Input name="to" label="Name" defaultValue={name} />
              <Button onClick={() => setNames([...names].reverse())}>Move</Button>
              <Button onClick={() => setAway(true)}>Leave</Button>
              <form
                action={(form) => say(`saved ${String(form.get("again"))}`)}
                onSubmit={() => say("sent")}
              >
                <Input name="again" label="Again" />
                <Button type="submit" onClick={() => setAsked(undefined)}>
                  Save and close
                </Button>
              </form>
            </Dialog>
          </div>
        ))}
      </Activity>
      <Button onClick={() => setAway(false)}>Come back</Button>
      <Suspense fallback={<p>Loading</p>}>
        <Waiting />
      </Suspense>
      <Button
        onClick={() => {
          history.pushState(null, "", "/photo");
          setRoute(true);
        }}
      >
        Photo
      </Button>
      {route && (
        <Dialog
          title="Photo"
          open
          onClose={() => {
            say("back");
            history.back();
          }}
        >
          <a
            href="/one"
            onClick={(event) => {
              event.preventDefault();
              // A router fetches the page before it changes the address, and some draw it a while after.
              setTimeout(() => history.pushState(null, "", "/one"), 30);
              setTimeout(() => setRoute(false), 300);
            }}
          >
            The first one
          </a>
        </Dialog>
      )}
    </>
  );
}
/** A dialog around which something is still to load. */
function Waiting() {
  const [open, setOpen] = useState(false);
  const [slow, setSlow] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Dialog title="Waiting" open={open} onClose={() => setOpen(false)}>
        <Button
          onClick={() => {
            setSlow(true);
            setTimeout(load, 100);
          }}
        >
          Load
        </Button>
        {slow && <Slow />}
      </Dialog>
    </>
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
      {shown.length === 0 && <p data-fp-filter-none="">No parts match “{search.trim()}”.</p>}
      <Filter things="notes" value={own} onValueChange={setOwn} shown={0} all={0} />
      {own && <p>{own === "x" ? `No notes match “${own}”.` : "Nothing here."}</p>}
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
      <ColorInput aria-label="Accent" onValueChange={(code) => say(`color ${code}`)} />
      <Gallery aria-label="Pictures" onValueChange={(name) => say(`picture ${name}`)}>
        {["Front", "Side", "Back"].map((name) => (
          <GalleryItem key={name} name={name}>
            <img src={PICTURE} alt={`The ${name.toLowerCase()}`} />
          </GalleryItem>
        ))}
      </Gallery>
    </div>
  );
}

function InTabs() {
  const [open, setOpen] = useState("npm");
  return (
    <>
      <Tabs aria-label="Install with" value={open} onValueChange={setOpen}>
        {["npm", "pnpm", "yarn"].map((id) => (
          <Tab key={id} id={id} label={id}>
            {`Use ${id}.`}
          </Tab>
        ))}
      </Tabs>
      <Button onClick={() => setOpen("yarn")}>Yarn, please</Button>
    </>
  );
}

const PICTURE = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='9' height='9'/>";

/** A page often draws the pictures in a component of its own, which the gallery can't look into. */
function Picture({ name }: { name: string }) {
  return (
    <GalleryItem name={name}>
      <img src={PICTURE} alt={name} />
    </GalleryItem>
  );
}
function Pictures() {
  const [n, setN] = useState(0);
  const sets = ["Day", "Night"];
  return (
    <>
      {["one", "two"].map((id) => (
        <Gallery key={id} id={id} aria-label={id}>
          <Picture name="Front" />
          <Picture name="Side" />
        </Gallery>
      ))}
      <Gallery id="sets" aria-label="Sets">
        <>
          {sets.map((set) => (
            <GallerySet key={set} name={set}>
              <Picture name={`${set} front`} />
              <Picture name={`${set} side`} />
              {n > 0 && <Picture name={`${set} back`} />}
            </GallerySet>
          ))}
        </>
      </Gallery>
      <Gallery id="mixed" aria-label="Mixed">
        <Picture name="Front" />
        <GalleryItem name="Side">
          <img src={PICTURE} alt="Side" />
        </GalleryItem>
      </Gallery>
      <Button onClick={() => setN(n + 1)}>Drawn {n}</Button>
    </>
  );
}

/** The list behind the gallery changes while someone looks at it. */
function Changing() {
  const [names, setNames] = useState(["A", "B", "C"]);
  const [sets, setSets] = useState(["Day", "Night", "Dusk"]);
  return (
    <>
      <Gallery id="items" aria-label="Items">
        {names.map((name) => (
          <GalleryItem key={name} name={name}>
            <img src={PICTURE} alt={name} />
          </GalleryItem>
        ))}
      </Gallery>
      <Gallery id="sets" aria-label="Sets">
        {sets.map((set) => (
          <GallerySet key={set} name={set}>
            <Picture name={`${set} front`} />
            <Picture name={`${set} side`} />
          </GallerySet>
        ))}
      </Gallery>
      <Button onClick={() => setNames(["Z", ...names])}>Add in front</Button>
      <Button onClick={() => setNames(names.filter((name) => name !== "B"))}>Take B away</Button>
      <Button onClick={() => setSets(sets.slice(1))}>Take a set away</Button>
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
      <Tabs aria-label="Install with">
        <Tab id="a" label="a">
          Panel a
        </Tab>
        <Tab id="b" label="b">
          Panel b
        </Tab>
      </Tabs>
      <Slider name="infill" label="Infill" unit="%" defaultValue={15} />
      <Gallery aria-label="Pictures">
        <Picture name="Front" />
        <Picture name="Side" />
      </Gallery>
      <Button onClick={() => setN(n + 1)}>Drawn {n}</Button>
    </>
  );
}

export const cases: Record<string, ComponentType> = {
  "/dialogs": Dialogs,
  "/menus": Menus,
  "/held": Held,
  "/free": Free,
  "/reset": Reset,
  "/gone": Gone,
  "/moved": Moved,
  "/saved": Saved,
  "/search": Search,
  "/heard": Heard,
  "/tabs": InTabs,
  "/pictures": Pictures,
  "/changing": Changing,
  "/late": Late,
};
