import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button, State } from "@fireproofed/design/react";
import { List, ListRow } from "@fireproofed/design/react/list";
import { start } from "@fireproofed/design/scripts";
import { createRoot } from "react-dom/client";

start();
createRoot(document.querySelector("#root") as HTMLElement).render(
  <List columns="1fr auto auto">
    <ListRow name="Bag comb" href="#bag-comb">
      <State state="done">Done</State>
      <Button variant="underline" onClick={() => console.log("again")}>
        Build again
      </Button>
    </ListRow>
  </List>,
);
