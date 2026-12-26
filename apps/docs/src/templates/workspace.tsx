import {
  Button,
  Code,
  Fact,
  Facts,
  Input,
  List,
  ListEnd,
  ListRow,
  Masthead,
  Nav,
  NavGroup,
  NavLink,
  Notice,
  Panel,
  Panels,
  Progress,
  Row,
  State,
} from "@fireproofed/design/react";

const runs = [
  ["Export bag-comb.3mf", "done", "Done", "2 min"],
  ["Check contrast on slate preset", "running", "Running", "now"],
  ["Rebuild OpenSCAD previews", "warning", "Needs review", "14 min"],
  ["Upload release archive", "failed", "Failed", "1 h"],
] as const;

export default function Workspace() {
  return (
    <>
      <Masthead
        name="Errands"
        href="#"
        end={
          <form action="#search">
            <Input aria-label="Search tasks" name="q" type="search" placeholder="Search tasks" />
          </form>
        }
      >
        <a href="#tasks" aria-current="page">
          Tasks
        </a>
        <a href="#agents">Agents</a>
        <a href="#settings">Settings</a>
      </Masthead>
      <Panels
        as="main"
        id="main"
        layout="sidebar"
        side="15rem"
        fill
        height="calc(100dvh - var(--fp-mast))"
      >
        <Panel as="div" title="Projects">
          <Nav aria-label="Projects">
            <NavGroup title="Active">
              <NavLink href="#fireproof" count="4" current>
                fireproof-design
              </NavLink>
              <NavLink href="#parts" count="2">
                small-parts
              </NavLink>
              <NavLink href="#weather" count="1">
                slow-weather
              </NavLink>
            </NavGroup>
            <NavGroup title="Queues">
              <NavLink href="#review" count="1">
                Needs review
              </NavLink>
              <NavLink href="#failed" count="1">
                Failed
              </NavLink>
            </NavGroup>
          </Nav>
        </Panel>
        <Panels layout="grid" column="24rem">
          <Panel
            title="fireproof-design"
            level={1}
            actions={
              <Button variant="underline" icon="plus">
                New task
              </Button>
            }
          >
            <Notice tone="warning" title="1 run needs a second look">
              <p>The OpenSCAD preview is 2 mm wider than the print bed.</p>
            </Notice>
            <List columns="minmax(0, 1fr) auto auto">
              {runs.map(([name, state, label, when], i) => (
                <ListRow key={name} name={name} href={`#run-${i}`} current={i === 1}>
                  <State state={state} variant="tint">
                    {label}
                  </State>
                  <ListEnd>{when}</ListEnd>
                </ListRow>
              ))}
            </List>
          </Panel>
          <Panel
            title="Check contrast on slate preset"
            actions={<Button variant="underline">Stop</Button>}
          >
            <Progress id="build-step" label="Running token checks" value={7} max={10} />
            <Facts>
              <Fact label="Branch" mono>
                design-expression
              </Fact>
              <Fact label="Agent" mono>
                worker-2
              </Fact>
              <Fact label="Started" mono>
                2026-12-26 22:14
              </Fact>
              <Fact label="State">
                <State state="running">Running</State>
              </Fact>
            </Facts>
            <Code
              name="output.log"
              aria-label="Build output"
              code={`tokens.ts   checked 36 roles and 4 accent presets
components  556 passed
astro       1404 passed`}
            />
            <Row>
              <Button variant="primary">Open diff</Button>
              <Button>Copy log</Button>
            </Row>
          </Panel>
        </Panels>
      </Panels>
    </>
  );
}
