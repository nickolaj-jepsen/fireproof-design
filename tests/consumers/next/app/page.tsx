import { Button, State } from "@fireproofed/design/react";
import Link from "next/link";

export default function Page() {
  return (
    <main>
      <Button variant="primary">Save</Button>
      <State state="done">Done</State>
      <Button href="/" link={Link} variant="underline">
        Start again
      </Button>
    </main>
  );
}
