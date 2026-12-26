import { examples } from "../../contract.ts";
import { Menu, MenuItem } from "./menu.tsx";

export default examples([
  {
    name: "Actions for one thing",
    about: "The one that destroys something comes last, with a hairline above it.",
    react: (
      <Menu label="Actions">
        <MenuItem>Rename</MenuItem>
        <MenuItem>Move to another project</MenuItem>
        <MenuItem href="/tasks/42/log">Show the log</MenuItem>
        <MenuItem divider>Delete the task</MenuItem>
      </Menu>
    ),
    html: `<button type="button" class="fp-button" popovertarget="task-actions">Actions <span class="fp-icon" data-icon="chevron-down"></span></button>
<div class="fp-menu" id="task-actions" popover="auto">
  <ul role="list">
    <li><button type="button" class="fp-menu-item">Rename</button></li>
    <li><button type="button" class="fp-menu-item">Move to another project</button></li>
    <li><a class="fp-menu-item" href="/tasks/42/log">Show the log</a></li>
    <li data-divider><button type="button" class="fp-menu-item">Delete the task</button></li>
  </ul>
</div>`,
  },
  {
    name: "Drawn in place",
    about: "Only to show it here, without `popover`. Icons go on every item or on none.",
    react: (
      <Menu id="file-actions" popover={undefined} style={{ width: "max-content" }}>
        <MenuItem icon="copy">Copy the path</MenuItem>
        <MenuItem icon="download" href="/bag-comb.stl" download>
          Download STL
        </MenuItem>
        <MenuItem icon="cube" aria-disabled="true">
          View in 3D
        </MenuItem>
        <MenuItem icon="trash" divider>
          Delete the file
        </MenuItem>
      </Menu>
    ),
    html: `<div class="fp-menu" id="file-actions" style="width:max-content">
  <ul role="list">
    <li><button type="button" class="fp-menu-item"><span class="fp-icon" data-icon="copy"></span>Copy the path</button></li>
    <li><a class="fp-menu-item" href="/bag-comb.stl" download><span class="fp-icon" data-icon="download"></span>Download STL</a></li>
    <li><button type="button" class="fp-menu-item" aria-disabled="true"><span class="fp-icon" data-icon="cube"></span>View in 3D</button></li>
    <li data-divider><button type="button" class="fp-menu-item"><span class="fp-icon" data-icon="trash"></span>Delete the file</button></li>
  </ul>
</div>`,
  },
]);
