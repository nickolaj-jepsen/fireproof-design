import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { CopyButton } from "../copy/copy.tsx";
import { FileFolder, FileRow, Files } from "./files.tsx";

export default examples([
  {
    name: "Downloads",
    react: (
      <Files>
        <FileRow
          name="bag-comb.3mf"
          size="248 kB"
          actions={
            <>
              <CopyButton variant="icon" value="https://example.com/bag-comb.3mf">
                Copy the link to bag-comb.3mf
              </CopyButton>
              <Button variant="icon" icon="download" href="#bag-comb.3mf" download>
                Download bag-comb.3mf
              </Button>
            </>
          }
        />
        <FileRow
          name="bag-comb.scad"
          size="9 kB"
          actions={
            <>
              <CopyButton variant="icon" value="https://example.com/bag-comb.scad">
                Copy the link to bag-comb.scad
              </CopyButton>
              <Button variant="icon" icon="download" href="#bag-comb.scad" download>
                Download bag-comb.scad
              </Button>
            </>
          }
        />
      </Files>
    ),
    html: `<ul role="list" class="fp-list fp-files">
  <li class="fp-list-row">
    <span class="fp-list-name fp-files-name">bag-comb.3mf</span>
    <div class="fp-list-end fp-files-end">
      <span>248 kB</span>
      <button type="button" class="fp-copy" data-variant="icon" data-fp-copy="https://example.com/bag-comb.3mf" data-fp-script>
        <span class="fp-copy-label">Copy the link to bag-comb.3mf</span>
        <span class="fp-copy-done" aria-hidden="true">Copied</span>
      </button>
      <a class="fp-button" data-variant="icon" href="#bag-comb.3mf" download>
        <span class="fp-icon" data-icon="download"></span>
        <span class="fp-visually-hidden">Download bag-comb.3mf</span>
      </a>
    </div>
  </li>
  <li class="fp-list-row">
    <span class="fp-list-name fp-files-name">bag-comb.scad</span>
    <div class="fp-list-end fp-files-end">
      <span>9 kB</span>
      <button type="button" class="fp-copy" data-variant="icon" data-fp-copy="https://example.com/bag-comb.scad" data-fp-script>
        <span class="fp-copy-label">Copy the link to bag-comb.scad</span>
        <span class="fp-copy-done" aria-hidden="true">Copied</span>
      </button>
      <a class="fp-button" data-variant="icon" href="#bag-comb.scad" download>
        <span class="fp-icon" data-icon="download"></span>
        <span class="fp-visually-hidden">Download bag-comb.scad</span>
      </a>
    </div>
  </li>
</ul>`,
  },
  {
    name: "Folders",
    about: "The icons are there because there are folders. The file on this page is marked.",
    react: (
      <Files>
        <FileRow name="SKILL.md" href="#skill" current size="4 kB" />
        <FileFolder name="references">
          <FileRow name="filaments.md" href="#filaments" size="12 kB" />
          <FileFolder name="printers">
            <FileRow name="bed-sizes.json" href="#bed-sizes" size="2 kB" />
          </FileFolder>
        </FileFolder>
        <FileFolder name="scripts">
          <FileRow name="slice.py" href="#slice" size="7 kB" />
        </FileFolder>
      </Files>
    ),
    html: `<ul role="list" class="fp-list fp-files">
  <li class="fp-list-row">
    <a class="fp-list-name fp-files-name" href="#skill" aria-current="page">SKILL.md</a>
    <div class="fp-list-end fp-files-end"><span>4 kB</span></div>
  </li>
  <li class="fp-files-folder">
    <div class="fp-list-row"><span class="fp-list-name fp-files-title">references</span></div>
    <ul role="list" class="fp-files-inside">
      <li class="fp-list-row">
        <a class="fp-list-name fp-files-name" href="#filaments">filaments.md</a>
        <div class="fp-list-end fp-files-end"><span>12 kB</span></div>
      </li>
      <li class="fp-files-folder">
        <div class="fp-list-row"><span class="fp-list-name fp-files-title">printers</span></div>
        <ul role="list" class="fp-files-inside">
          <li class="fp-list-row">
            <a class="fp-list-name fp-files-name" href="#bed-sizes">bed-sizes.json</a>
            <div class="fp-list-end fp-files-end"><span>2 kB</span></div>
          </li>
        </ul>
      </li>
    </ul>
  </li>
  <li class="fp-files-folder">
    <div class="fp-list-row"><span class="fp-list-name fp-files-title">scripts</span></div>
    <ul role="list" class="fp-files-inside">
      <li class="fp-list-row">
        <a class="fp-list-name fp-files-name" href="#slice">slice.py</a>
        <div class="fp-list-end fp-files-end"><span>7 kB</span></div>
      </li>
    </ul>
  </li>
</ul>`,
  },
]);
