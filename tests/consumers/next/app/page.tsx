import {
  Button,
  Checkbox,
  Code,
  CopyButton,
  Dialog,
  Filter,
  Gallery,
  GalleryItem,
  Input,
  List,
  ListRow,
  Menu,
  MenuItem,
  Prose,
  RadioGroup,
  Segmented,
  Select,
  Slider,
  State,
  Tab,
  Table,
  Tabs,
  ThemePicker,
} from "@fireproofed/design/react";
import { markdownComponents } from "@fireproofed/design/react/markdown";
import { fireproof, highlighter } from "@fireproofed/design/shiki";
import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { createHighlighter } from "shiki";
import { Search } from "./search";

const highlight = highlighter(await createHighlighter({ themes: [fireproof], langs: ["ts"] }));
const components = markdownComponents({ highlight, link: Link });
const TEXT = `
\`\`\`ts title="src/size.ts"
const size = "4K"; // the largest
\`\`\`

| Size | Weight |
| ---- | -----: |
| 180  |   21 g |
`;

/** All of it is a server component, apart from the search. None of them may ask for the browser. */
export default function Page() {
  return (
    <main>
      <Button variant="primary">Save</Button>
      <State state="done">Done</State>
      <Button href="/" link={Link} variant="underline">
        Start again
      </Button>
      <form action="/save">
        <Input name="title" label="Title" hint="A few words." error="Too short." />
        <Select name="size" label="Size" options={["2K", "4K"]} defaultValue="4K" />
        <Segmented name="shape" label="Shape" options={["16:9", "21:9"]} />
        <RadioGroup name="license" label="License" options={["CC0", "CC BY"]} />
        <Slider name="grain" label="Grain" unit="%" defaultValue={15} />
        <Checkbox name="credit">Show who took it</Checkbox>
      </form>
      <Menu label="Actions">
        <MenuItem command="show-modal" commandfor="delete">
          Delete
        </MenuItem>
      </Menu>
      <Dialog id="delete" title="Delete it?">
        It can't be undone.
      </Dialog>
      <Filter things="parts" list="parts" />
      <List id="parts">
        <ListRow name="Bag comb" href="/bag-comb" link={Link} />
      </List>
      <Tabs aria-label="Install with">
        <Tab id="npm" label="npm">
          npm add
        </Tab>
        <Tab id="pnpm" label="pnpm">
          pnpm add
        </Tab>
      </Tabs>
      <Gallery aria-label="Pictures">
        <GalleryItem name="Front">
          <img src="/front.webp" alt="The front" />
        </GalleryItem>
        <GalleryItem name="Side">
          <img src="/side.webp" alt="The side" />
        </GalleryItem>
      </Gallery>
      <Table caption="Sizes">
        <tbody>
          <tr>
            <td>180</td>
          </tr>
        </tbody>
      </Table>
      <CopyButton value="4K" />
      <Code name="size.ts" lang="ts" code="const size = 4;" highlight={highlight} />
      <Prose>
        <Markdown remarkPlugins={[remarkGfm]} components={components}>
          {TEXT}
        </Markdown>
      </Prose>
      <Search />
      <ThemePicker />
    </main>
  );
}
