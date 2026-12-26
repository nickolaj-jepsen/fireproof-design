import { examples } from "../../contract.ts";
import { Code } from "./code.tsx";
import { highlight } from "./highlight.examples.ts";

export default examples([
  {
    name: "With a name and a copy button",
    about: "`highlight` is made from Shiki once, for the whole site.",
    react: (
      <Code
        name="src/theme.ts"
        copy
        lang="ts"
        code={`/** The colors of a theme, by name. */
export function read(name: string) {
  return themes[name] ?? "ember";
}`}
        highlight={highlight}
      />
    ),
    html: `<div class="fp-code">
  <div class="fp-code-head">
    <span class="fp-code-name">src/theme.ts</span>
    <button type="button" class="fp-copy" aria-label="Copy src/theme.ts" data-fp-copy="" data-fp-script>
      <span class="fp-copy-label">Copy</span>
      <span class="fp-copy-done" aria-hidden="true">Copied</span>
    </button>
  </div>
  <pre class="fp-code-body" role="group" aria-label="src/theme.ts" tabindex="0"><code data-fp-copy-source><span style="color:var(--fp-code-comment)">/** The colors of a theme, by name. */</span>
<span style="color:var(--fp-code-keyword)">export function </span><span style="color:var(--fp-code-function)">read</span><span style="color:var(--fp-code-punctuation)">(</span><span style="color:var(--fp-code-tag)">name</span><span style="color:var(--fp-code-punctuation)">: </span><span style="color:var(--fp-code-type)">string</span><span style="color:var(--fp-code-punctuation)">) {</span>
  <span style="color:var(--fp-code-keyword)">return</span> themes<span style="color:var(--fp-code-punctuation)">[</span>name<span style="color:var(--fp-code-punctuation)">] ?? </span><span style="color:var(--fp-code-string)">"ember"</span><span style="color:var(--fp-code-punctuation)">;</span>
<span style="color:var(--fp-code-punctuation)">}</span></code></pre>
</div>`,
  },
  {
    name: "Output",
    about: "Nobody copies it, so it needs no head. It still needs a label.",
    react: (
      <Code
        aria-label="What the build prints"
        code={`bag-comb.3mf      248 kB   41 g   2 h 10 min
cable-clip.3mf     31 kB    3 g       15 min`}
      />
    ),
    html: `<div class="fp-code">
  <pre class="fp-code-body" role="group" aria-label="What the build prints" tabindex="0"><code data-fp-copy-source>bag-comb.3mf      248 kB   41 g   2 h 10 min
cable-clip.3mf     31 kB    3 g       15 min</code></pre>
</div>`,
  },
  {
    name: "A marked line",
    react: (
      <Code
        name="bag-comb.scad"
        copy
        lang="scad"
        code={`slots = 3;
thickness = 4; // The thickest bag that fits
layer = 0.2;`}
        highlight={highlight}
        marks={{ 2: "marked" }}
      />
    ),
    html: `<div class="fp-code">
  <div class="fp-code-head">
    <span class="fp-code-name">bag-comb.scad</span>
    <button type="button" class="fp-copy" aria-label="Copy bag-comb.scad" data-fp-copy="" data-fp-script>
      <span class="fp-copy-label">Copy</span>
      <span class="fp-copy-done" aria-hidden="true">Copied</span>
    </button>
  </div>
  <pre class="fp-code-body" role="group" aria-label="bag-comb.scad" tabindex="0"><code data-fp-copy-source><span class="fp-code-line">slots <span style="color:var(--fp-code-punctuation)">= </span><span style="color:var(--fp-code-number)">3</span><span style="color:var(--fp-code-punctuation)">;</span></span>
<span class="fp-code-line" data-mark="marked">thickness <span style="color:var(--fp-code-punctuation)">= </span><span style="color:var(--fp-code-number)">4</span><span style="color:var(--fp-code-punctuation)">; </span><span style="color:var(--fp-code-comment)">// The thickest bag that fits</span></span>
<span class="fp-code-line">layer <span style="color:var(--fp-code-punctuation)">= </span><span style="color:var(--fp-code-number)">0.2</span><span style="color:var(--fp-code-punctuation)">;</span></span></code></pre>
</div>`,
  },
  {
    name: "What changed",
    about: "The button copies the result, without the lines that were removed.",
    react: (
      <Code
        name="settings.json"
        copy
        lang="json"
        code={`{
  "theme": "dark",
  "theme": "system",
  "accent": "ember",
  "density": "compact"
}`}
        highlight={highlight}
        marks={{ 2: "removed", 3: "added", 4: "added" }}
      />
    ),
    html: `<div class="fp-code">
  <div class="fp-code-head">
    <span class="fp-code-name">settings.json</span>
    <button type="button" class="fp-copy" aria-label="Copy settings.json" data-fp-copy="" data-fp-script>
      <span class="fp-copy-label">Copy</span>
      <span class="fp-copy-done" aria-hidden="true">Copied</span>
    </button>
  </div>
  <pre class="fp-code-body" role="group" aria-label="settings.json" tabindex="0"><code data-fp-copy-source><span class="fp-code-line"><span style="color:var(--fp-code-punctuation)">{</span></span>
<span class="fp-code-line" data-mark="removed">  <span style="color:var(--fp-code-punctuation)">"</span><span style="color:var(--fp-code-variable)">theme</span><span style="color:var(--fp-code-punctuation)">": </span><span style="color:var(--fp-code-string)">"dark"</span><span style="color:var(--fp-code-punctuation)">,</span></span>
<span class="fp-code-line" data-mark="added">  <span style="color:var(--fp-code-punctuation)">"</span><span style="color:var(--fp-code-variable)">theme</span><span style="color:var(--fp-code-punctuation)">": </span><span style="color:var(--fp-code-string)">"system"</span><span style="color:var(--fp-code-punctuation)">,</span></span>
<span class="fp-code-line" data-mark="added">  <span style="color:var(--fp-code-punctuation)">"</span><span style="color:var(--fp-code-variable)">accent</span><span style="color:var(--fp-code-punctuation)">": </span><span style="color:var(--fp-code-string)">"ember"</span><span style="color:var(--fp-code-punctuation)">,</span></span>
<span class="fp-code-line">  <span style="color:var(--fp-code-punctuation)">"</span><span style="color:var(--fp-code-variable)">density</span><span style="color:var(--fp-code-punctuation)">": </span><span style="color:var(--fp-code-string)">"compact"</span></span>
<span class="fp-code-line"><span style="color:var(--fp-code-punctuation)">}</span></span></code></pre>
</div>`,
  },
  {
    name: "Long lines that wrap",
    about: "For text that is read and not compared. The rest of a long line is indented.",
    react: (
      <Code
        name="AGENTS.md"
        copy
        wrap
        lang="md"
        code={`# Parts
- Measure the bag before you change the comb. The slot has to be 0.4 mm wider than the thickest bag.
  - Print one slot first. It takes 9 minutes and shows if the clip of the bag holds.`}
        highlight={highlight}
      />
    ),
    html: `<div class="fp-code" data-wrap>
  <div class="fp-code-head">
    <span class="fp-code-name">AGENTS.md</span>
    <button type="button" class="fp-copy" aria-label="Copy AGENTS.md" data-fp-copy="" data-fp-script>
      <span class="fp-copy-label">Copy</span>
      <span class="fp-copy-done" aria-hidden="true">Copied</span>
    </button>
  </div>
  <pre class="fp-code-body"><code data-fp-copy-source><span class="fp-code-line"><span style="color:var(--fp-code-punctuation);font-weight:bold">#</span><span style="font-weight:bold"> Parts</span></span>
<span class="fp-code-line"><span style="color:var(--fp-code-punctuation)">-</span> Measure the bag before you change the comb. The slot has to be 0.4 mm wider than the thickest bag.</span>
<span class="fp-code-line" style="--fp-code-indent:2">  <span style="color:var(--fp-code-punctuation)">-</span> Print one slot first. It takes 9 minutes and shows if the clip of the bag holds.</span></code></pre>
</div>`,
  },
]);
