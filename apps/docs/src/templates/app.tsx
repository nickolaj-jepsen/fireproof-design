import {
  Button,
  Code,
  Field,
  FieldActions,
  Item,
  ItemList,
  Masthead,
  Notice,
  Panel,
  Panels,
  Prose,
  State,
  Textarea,
} from "@fireproofed/design/react";

const tasks = [
  { name: "Fix the login redirect", state: "waiting", word: "Has a question", age: "2 min" },
  { name: "Move the icons to a sprite", state: "running", word: "Running", age: "14 min" },
  { name: "Update the lockfile", state: "failed", word: "Failed", age: "1 h" },
  { name: "Describe the export format", state: undefined, word: "Done", age: "3 h" },
  { name: "Try the new test runner", state: "queued", word: "Queued", age: "3 h" },
] as const;

/** The page needs `<html data-surface="panels" data-density="compact">`. */
export default function App() {
  return (
    <>
      <Masthead name="Errands" href="#" position="static">
        <a href="#tasks" aria-current="page">
          Tasks
        </a>
        <a href="#agents">Agents</a>
        <a href="#settings">Settings</a>
      </Masthead>
      <main id="main">
        <Panels layout="sidebar" fill side="20rem" height="calc(100dvh - var(--fp-mast))">
          <Panel
            title="Tasks"
            actions={
              <Button variant="underline" icon="play">
                New task
              </Button>
            }
          >
            <ItemList metaWidth="8.5rem">
              {tasks.map((task) => (
                <Item
                  key={task.name}
                  name={task.name}
                  href="#task"
                  current={task.state === "waiting"}
                  meta={
                    <>
                      <State state={task.state}>{task.word}</State>
                      <span>{task.age}</span>
                    </>
                  }
                />
              ))}
            </ItemList>
          </Panel>
          <Panel
            title="Fix the login redirect"
            level={1}
            actions={<Button variant="underline">Stop</Button>}
          >
            <Notice tone="warning" title="Which page should open after logging in?">
              <p>
                The old code went to the page you came from. The new test expects the start page.
              </p>
            </Notice>
            <Prose size="small">
              <p>
                The redirect is lost because the address is read after the session is cleared.
                Reading it first fixes 3 of the 4 tests.
              </p>
            </Prose>
            <Code
              name="src/login.ts"
              code={
                'const next = url.searchParams.get("next");\nawait session.clear();\nredirect(next ?? "/");'
              }
            />
            <form action="#sent">
              <Field id="answer" label="Answer">
                <Textarea id="answer" name="answer" rows={3} />
              </Field>
              <FieldActions>
                <Button type="submit" variant="primary">
                  Send
                </Button>
              </FieldActions>
            </form>
          </Panel>
        </Panels>
      </main>
    </>
  );
}
