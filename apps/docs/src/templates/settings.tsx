import {
  Button,
  describedBy,
  Field,
  FieldActions,
  FieldGroup,
  FieldSet,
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
  Radio,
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
          <Nav label="Settings">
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
                <Field id="name" label="Name" layout="row">
                  <Input id="name" name="name" defaultValue="Bag comb" required />
                </Field>
                <Field
                  id="folder"
                  label="Folder"
                  layout="row"
                  hint="Where finished work is saved. Relative to your home folder."
                >
                  <Input
                    id="folder"
                    name="folder"
                    defaultValue="dev/bag-comb"
                    aria-describedby={describedBy("folder", "hint")}
                  />
                </Field>
                <Field id="branch" label="Start from" layout="row">
                  <Select id="branch" name="branch" defaultValue="main">
                    <option>main</option>
                    <option>next</option>
                    <option>The branch that is open</option>
                  </Select>
                </Field>
                <Field
                  id="timeout"
                  label="Stop after"
                  layout="row"
                  error="“an hour” is not a number. Write the minutes, such as 60."
                  hint="In minutes."
                >
                  <Input
                    id="timeout"
                    name="timeout"
                    inputMode="numeric"
                    defaultValue="an hour"
                    aria-invalid="true"
                    aria-describedby={describedBy("timeout", "error", "hint")}
                  />
                </Field>
              </FieldGroup>
            </Section>

            <Section id="review" title="Review">
              <FieldSet label="Before work is merged">
                <Radio name="review" value="always" defaultChecked>
                  Ask me every time
                </Radio>
                <Radio
                  name="review"
                  value="checks"
                  hint="Changes to settings and secrets still ask."
                >
                  Merge when the checks pass
                </Radio>
                <Radio name="review" value="never">
                  Never merge, only open a pull request
                </Radio>
              </FieldSet>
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
