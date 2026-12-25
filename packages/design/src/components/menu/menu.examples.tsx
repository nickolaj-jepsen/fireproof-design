import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Icon } from "../icon/icon.tsx";
import { Menu, MenuGroup, MenuItem } from "./menu.tsx";

export default examples([
  {
    name: "Actions for one thing",
    about: "The one that destroys something comes last, in a group of its own.",
    react: (
      <>
        <Button popoverTarget="task-actions">
          Actions <Icon name="chevron-down" />
        </Button>
        <Menu id="task-actions">
          <MenuGroup>
            <MenuItem popoverTarget="task-actions">Rename</MenuItem>
            <MenuItem popoverTarget="task-actions">Move to another project</MenuItem>
            <MenuItem href="/tasks/42/log">Show the log</MenuItem>
          </MenuGroup>
          <MenuGroup>
            <MenuItem popoverTarget="task-actions">Delete the task</MenuItem>
          </MenuGroup>
        </Menu>
      </>
    ),
    html: `<button type="button" class="fp-button" popovertarget="task-actions">Actions <span class="fp-icon" data-icon="chevron-down"></span></button>
<div class="fp-menu" id="task-actions" popover="auto">
  <ul role="list" class="fp-menu-group">
    <li><button type="button" class="fp-menu-item" popovertarget="task-actions" popovertargetaction="hide">Rename</button></li>
    <li><button type="button" class="fp-menu-item" popovertarget="task-actions" popovertargetaction="hide">Move to another project</button></li>
    <li><a class="fp-menu-item" href="/tasks/42/log">Show the log</a></li>
  </ul>
  <ul role="list" class="fp-menu-group">
    <li><button type="button" class="fp-menu-item" popovertarget="task-actions" popovertargetaction="hide">Delete the task</button></li>
  </ul>
</div>`,
  },
  {
    name: "Drawn in place",
    about: "Only to show it here, without `popover`. Icons go on every item or on none.",
    react: (
      <Menu id="file-actions" popover={undefined} style={{ width: "max-content" }}>
        <MenuGroup>
          <MenuItem icon="copy">Copy the path</MenuItem>
          <MenuItem icon="download" href="/bag-comb.stl" download>
            Download STL
          </MenuItem>
          <MenuItem icon="cube" aria-disabled="true">
            View in 3D
          </MenuItem>
        </MenuGroup>
        <MenuGroup>
          <MenuItem icon="trash">Delete the file</MenuItem>
        </MenuGroup>
      </Menu>
    ),
    html: `<div class="fp-menu" id="file-actions" style="width:max-content">
  <ul role="list" class="fp-menu-group">
    <li><button type="button" class="fp-menu-item"><span class="fp-icon" data-icon="copy"></span>Copy the path</button></li>
    <li><a class="fp-menu-item" href="/bag-comb.stl" download><span class="fp-icon" data-icon="download"></span>Download STL</a></li>
    <li><button type="button" class="fp-menu-item" aria-disabled="true"><span class="fp-icon" data-icon="cube"></span>View in 3D</button></li>
  </ul>
  <ul role="list" class="fp-menu-group">
    <li><button type="button" class="fp-menu-item"><span class="fp-icon" data-icon="trash"></span>Delete the file</button></li>
  </ul>
</div>`,
  },
]);
