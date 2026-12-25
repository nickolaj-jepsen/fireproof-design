import { Button, State } from "@fireproofed/design/react";

export default function Page() {
  return (
    <main>
      <Button variant="primary">Save</Button>
      <State state="done">Done</State>
    </main>
  );
}
