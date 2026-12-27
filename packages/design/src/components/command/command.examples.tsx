import { examples } from "../../contract.ts";
import { Command } from "./command.tsx";

export default examples([
  {
    name: "One command",
    react: <Command command="pnpm add @fireproofed/design" />,
    html: `<div class="fp-command">
  <code class="fp-command-text" data-fp-copy-source>pnpm add <span class="fp-command-word">@fireproofed/<wbr>design</span></code>
  <button type="button" class="fp-copy" data-fp-copy="" data-fp-script>
    <span class="fp-copy-label">Copy</span>
    <span class="fp-copy-done" aria-hidden="true">Copied</span>
  </button>
</div>`,
  },
  {
    name: "A long one",
    about:
      "It wraps, because half a command that is out of sight can't be checked before it runs. An option or a path stays in one piece.",
    react: (
      <Command
        command="openscad --export-format 3mf --define slots=6 --define layer_height=0.2 --output build/bag-comb.3mf projects/bag-comb/bag-comb.scad"
        copyLabel="Copy the render command"
      />
    ),
    html: `<div class="fp-command">
  <code class="fp-command-text" data-fp-copy-source>openscad <span class="fp-command-word">--export-format</span> 3mf <span class="fp-command-word">--define</span> slots=6 <span class="fp-command-word">--define</span> layer_height=0.2 <span class="fp-command-word">--output</span> <span class="fp-command-word">build/<wbr>bag-comb.3mf</span> <span class="fp-command-word">projects/<wbr>bag-comb/<wbr>bag-comb.scad</span></code>
  <button type="button" class="fp-copy" aria-label="Copy the render command" data-fp-copy="" data-fp-script>
    <span class="fp-copy-label">Copy</span>
    <span class="fp-copy-done" aria-hidden="true">Copied</span>
  </button>
</div>`,
  },
]);
