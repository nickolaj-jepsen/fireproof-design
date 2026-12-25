import {
  Button,
  FieldActions,
  FieldGroup,
  Footer,
  Input,
  Intro,
  Masthead,
  Notice,
  Page,
  PageMain,
  PageRail,
  Nav,
  NavLink,
  RadioGroup,
  Section,
  Select,
  Switch,
  ThemePicker,
} from "@fireproofed/design/react";

export default function Settings() {
  return (
    <>
      <Masthead name="Errands" href="#">
        <a href="#tasks">Tasks</a>
        <a href="#agents">Agents</a>
        <a href="#settings" aria-current="page">
          Settings
        </a>
      </Masthead>
      <Page rail="start">
        <PageRail as="div">
          <Nav aria-label="Settings">
            <NavLink href="#project" current>
              Project
            </NavLink>
            <NavLink href="#notifications">Notifications</NavLink>
            <NavLink href="#keys">Keys</NavLink>
          </Nav>
        </PageRail>
        <PageMain>
          <form action="#saved">
            <Intro title="Project" />
            <Notice tone="danger" role="alert" title="1 thing to fix">
              <p>
                <a href="#timeout">Stop after</a> has to be a number.
              </p>
            </Notice>

            <Section id="general" title="General">
              <FieldGroup>
                <Input label="Name" layout="row" name="name" defaultValue="Bag comb" required />
                <Input
                  label="Folder"
                  hint="Where finished work is saved. Relative to your home folder."
                  layout="row"
                  name="folder"
                  defaultValue="dev/bag-comb"
                />
                <Select
                  label="Start from"
                  layout="row"
                  name="branch"
                  defaultValue="main"
                  options={["main", "next", "The branch that is open"]}
                />
                <Input
                  label="Stop after"
                  hint="In minutes."
                  error="“an hour” is not a number. Write the minutes, such as 60."
                  layout="row"
                  name="timeout"
                  id="timeout"
                  inputMode="numeric"
                  defaultValue="an hour"
                />
              </FieldGroup>
            </Section>

            <Section id="review" title="Review">
              <RadioGroup
                label="Before work is merged"
                name="review"
                defaultValue="always"
                options={[
                  { value: "always", label: "Ask me every time" },
                  {
                    value: "checks",
                    label: "Merge when the checks pass",
                    hint: "Changes to settings and secrets still ask.",
                  },
                  { value: "never", label: "Never merge, only open a pull request" },
                ]}
              />
            </Section>

            <Section id="notifications" title="Notifications">
              <Switch layout="row" name="done" defaultChecked>
                When a task is done
              </Switch>
              <Switch
                layout="row"
                name="asks"
                defaultChecked
                hint="Also while the window is closed."
              >
                When a task has a question
              </Switch>
              <Switch layout="row" name="weekly">
                A summary every Monday
              </Switch>
            </Section>

            <FieldActions>
              <Button type="submit" variant="primary">
                Save
              </Button>
              <Button type="reset">Undo changes</Button>
            </FieldActions>
          </form>
        </PageMain>
      </Page>
      <Footer end={<ThemePicker />}>Errands 0.9, on this computer only.</Footer>
    </>
  );
}
