import {
  Button,
  Details,
  Fact,
  Facts,
  Intro,
  List,
  ListRow,
  Nav,
  NavLink,
  Panel,
  Panels,
  Section,
  State,
  Step,
  StepLine,
  Steps,
} from "@fireproofed/design/react";

export default function Workspace() {
  return (
    <Panels variant="panes" layout="sidebar" side="15rem" fill>
      <Panel
        as="div"
        title="Errands"
        actions={
          <Button variant="underline" href="#tasks" className="fp-visually-hidden">
            Go to tasks
          </Button>
        }
      >
        <Details summary="Menu">
          <Nav aria-label="Projects">
            <NavLink href="#fireproof" icon="folder" count="4" current>
              fireproof-design
            </NavLink>
            <NavLink href="#parts" icon="folder" count="2">
              small-parts
            </NavLink>
            <NavLink href="#weather" icon="folder" count="1">
              slow-weather
            </NavLink>
          </Nav>
          <Nav aria-label="Errands">
            <NavLink href="#search" icon="search">
              Search
            </NavLink>
            <NavLink href="#agents" icon="terminal">
              Agents
            </NavLink>
            <NavLink href="#settings" icon="settings">
              Settings
            </NavLink>
          </Nav>
        </Details>
      </Panel>
      <Panels as="main" variant="panes" layout="sidebar" side="clamp(21rem, 30vw, 27rem)">
        <Panel
          id="tasks"
          title="fireproof-design"
          level={1}
          front
          actions={<Button icon="plus">New task</Button>}
        >
          <List layout="stack">
            <ListRow name="Rebuild OpenSCAD previews" href="#previews" end="14 min">
              <State state="warning">Needs review</State>
            </ListRow>
            <ListRow name="Upload release archive" href="#upload" end="1 h">
              <State state="failed">Failed</State>
            </ListRow>
            <ListRow
              id="contrast-row"
              name="Check contrast on slate preset"
              href="#contrast"
              current
              end="now"
            >
              <State>Running</State>
            </ListRow>
            <ListRow name="Export bag-comb.3mf" href="#export" end="2 min">
              <State>Done</State>
            </ListRow>
          </List>
        </Panel>
        <Panel
          id="contrast"
          reading
          back={
            <Button variant="underline" icon="arrow-left" href="#contrast-row">
              Tasks
            </Button>
          }
          actions={
            <>
              <State>Running</State>
              <Button>Stop</Button>
              <Button variant="primary">Open diff</Button>
            </>
          }
        >
          <Intro
            title="Check contrast on slate preset"
            lead="Reads every text color on every background it stands on."
          />
          <Facts layout="columns">
            <Fact label="Agent" mono>
              worker-2
            </Fact>
            <Fact label="Started" mono>
              22:14
            </Fact>
            <Fact label="Running for" mono>
              3 min
            </Fact>
            <Fact label="Branch" mono>
              design-expression
            </Fact>
          </Facts>
          <Section title="Log" end="7 of 10 checks">
            <Steps value={7} max={10} barLabel="Checks done">
              <Step name="tokens.ts" end="4 of 4">
                <StepLine end="36 passed">Roles in light</StepLine>
                <StepLine end="36 passed">Roles in dark</StepLine>
                <StepLine end="4 passed">Accent presets</StepLine>
                <StepLine end="10 passed">Code colors</StepLine>
              </Step>
              <Step name="components" end="3 of 3">
                <StepLine end="556 passed">Light</StepLine>
                <StepLine end="556 passed">Dark</StepLine>
                <StepLine end="556 passed">Forced colors</StepLine>
              </Step>
              <Step name="astro" end="0 of 3" open>
                <StepLine end="612 of 1404">Light</StepLine>
                <StepLine end="Waiting">Dark</StepLine>
                <StepLine end="Waiting">Forced colors</StepLine>
              </Step>
            </Steps>
          </Section>
        </Panel>
      </Panels>
    </Panels>
  );
}
