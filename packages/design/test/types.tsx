/** Mistakes that the types have to refuse, and a few uses they have to take. `tsc` reads it, and nothing runs it. */
import {
  Button,
  Chart,
  ChartColumns,
  Checkbox,
  Code,
  ColorInput,
  CopyButton,
  Dialog,
  Field,
  Filter,
  Input,
  type Labelled,
  Menu,
  Meter,
  MeterBar,
  Nav,
  Popover,
  RadioGroup,
  Runs,
  RunsStrip,
  Segmented,
  Select,
  Slider,
  Step,
  Steps,
  Table,
  Tabs,
  Timeline,
  Trend,
} from "@fireproofed/design/react";
import type { ComponentProps } from "react";

/** A control of the site's own, made from one of these. */
const Named = ({ id, ...rest }: { id: string | undefined; label: string }) => (
  <Input id={id} {...rest} />
);
type PriceProps = Omit<ComponentProps<"input">, "type"> & Labelled;
const Price = (props: PriceProps) => <Input inputMode="decimal" {...props} />;

declare const size: "s" | "m";
declare const setSize: (size: "s" | "m") => void;
declare const act: () => void;
declare const done: number | undefined;

export const right = [
  <Input id="named-elsewhere" />,
  <Input type="search" aria-label="Search" onChange={(e) => e.currentTarget.value} />,
  <Segmented aria-label="Size" options={["s", "m"]} value={size} onValueChange={setSize} />,
  <Select aria-label="Size" options={["", { value: "s", label: "Small" }]} defaultValue="s" />,
  <Select label="Size" name="size" defaultValue="s">
    <optgroup label="Small">
      <option>s</option>
    </optgroup>
  </Select>,
  <Slider label="Grain" value={3} onValueChange={(n) => n.toFixed()} format={(n) => `${n} of 5`} />,
  <ColorInput label="Accent" value="#CF6A4C" onValueChange={(code) => code.trim()} />,
  <RadioGroup name="size" label="Size" options={["s", "m"]} value={null} onValueChange={setSize} />,
  <Segmented aria-label="Size" options={["s", "m"]} value={null} onValueChange={setSize} />,
  <Checkbox name="terms" error="Say yes to go on.">
    I agree
  </Checkbox>,
  <Price name="price" label="Price" />,
  <Named id={undefined} label="Price" />,
  <Timeline aria-label="Steps" max={90} scale={[]} minWidth="30rem">
    {null}
  </Timeline>,
  <Filter list="parts" things="parts" />,
  <Popover label="Install" aria-label="Install spellfix">
    Install it with Nix.
  </Popover>,
  <Filter things="parts" value="" onValueChange={act} shown={1} all={2} />,
  <Button command="--rename" commandfor="name" onClick={act}>
    Rename
  </Button>,
  <Steps value={done} max={7} barLabel="Checks done" />,
  <Trend values={[2, null, 3]} max={4} aria-label="3 weeks, rising" />,
  <Trend values={[2, 3]} aria-hidden />,
  <RunsStrip runs={["passed", "off", "failed"]} aria-label="1 of the last 3 runs passed" />,
  <RunsStrip runs={["passed", "failed"]} aria-hidden />,
  <Runs title="Nightly backup" text="No runs yet." runs={[]} start={undefined} end={undefined} />,
];

export const wrong = [
  // @ts-expect-error nothing says what it is for
  <Input name="to" />,
  // @ts-expect-error neither does one that is made from it
  <Price name="price" />,
  // @ts-expect-error a hint needs a label that shows
  <Input aria-label="Name" hint="A few words." />,
  // @ts-expect-error a form can't send it without a name
  <Segmented label="Size" options={["s", "m"]} />,
  // @ts-expect-error not one of the options
  <Segmented name="size" label="Size" options={["s", "m"]} defaultValue="l" />,
  // @ts-expect-error the choice could never change
  <RadioGroup name="size" label="Size" options={["s", "m"]} value="s" />,
  // @ts-expect-error `onValueChange` has the value
  <Segmented name="size" label="Size" options={["s", "m"]} onChange={act} />,
  // @ts-expect-error state has to hear that it closed
  <Dialog title="Delete it?" open />,
  // @ts-expect-error nothing could open it
  <Dialog title="Delete it?">It is gone then.</Dialog>,
  // @ts-expect-error a repeated id would open the wrong menu without a label
  <Menu>Rename</Menu>,
  // @ts-expect-error nothing would write the words when it moves
  <Slider label="Grain" format={(n) => `${n} of 5`} />,
  // @ts-expect-error nothing could change it
  <ColorInput label="Accent" value="#CF6A4C" />,
  // @ts-expect-error how many match?
  <Filter things="parts" value="" onValueChange={act} />,
  // @ts-expect-error a table needs a name
  <Table>rows</Table>,
  // @ts-expect-error a box needs one as well
  <Checkbox name="done" />,
  <Field label="Color">
    {/* @ts-expect-error the control has to get its id */}
    <input type="color" />
  </Field>,
  // @ts-expect-error the choice could never change
  <Tabs aria-label="Install with" value="npm">
    tabs
  </Tabs>,
  // @ts-expect-error a command for nothing
  <Button command="show-modal">Delete</Button>,
  // @ts-expect-error there is no such command
  <Button command="showModal" commandfor="delete">
    Delete
  </Button>,
  // @ts-expect-error nothing to copy
  <CopyButton>Copy</CopyButton>,
  // @ts-expect-error code is a string prop, not children
  <Code lang="ts">const a = 1;</Code>,
  // @ts-expect-error a list of links needs a name
  <Nav>links</Nav>,
  // @ts-expect-error so does a popover
  <Popover id="install">Install it with Nix.</Popover>,
  // @ts-expect-error also when it draws its button, which doesn't say what it belongs to
  <Popover label="Install">Install it with Nix.</Popover>,
  // @ts-expect-error nothing could open it
  <Popover aria-label="Install spellfix">Install it with Nix.</Popover>,
  // @ts-expect-error a line that fills up needs a name
  <Steps value={4} max={7} />,
  // @ts-expect-error 4 of how many?
  <Steps value={4} barLabel="Checks done" />,
  // @ts-expect-error what was done?
  <Step end="Fits" />,
  // @ts-expect-error it needs a name, or `aria-hidden` when the words around it say the same
  <Trend values={[2, 4, 3]} />,
  // @ts-expect-error it is drawn from numbers, not from words
  <Trend values={["2.1 million", "4 million"]} aria-label="2 weeks, rising" />,
  // @ts-expect-error it needs a name, or `aria-hidden` when the words beside it say the same
  <RunsStrip runs={["passed", "failed"]} />,
  // @ts-expect-error a run is "passed" when it went well
  <RunsStrip runs={["done", "failed"]} aria-hidden />,
  // @ts-expect-error nothing would say in words how many passed
  <Runs title="Nightly backup" runs={["passed"]} start="Dec 26" end="Dec 27" />,
  // @ts-expect-error a chart needs a name
  <ChartColumns columns={[]} />,
  // @ts-expect-error pointing at a day needs a mouse, so the numbers have to be in a table too
  <Chart title="Runs a day" text="The most on Dec 8.">
    x
  </Chart>,
  // @ts-expect-error a meter needs its limit
  <MeterBar value={3} />,
  // @ts-expect-error a meter says what it is
  <Meter text="$3" value={3} max={40} />,
  // @ts-expect-error a timeline needs a name, as a table does
  <Timeline max={90} scale={[]}>
    steps
  </Timeline>,
];
