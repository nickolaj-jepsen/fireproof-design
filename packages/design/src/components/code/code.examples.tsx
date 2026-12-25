import { examples } from "../../contract.ts";
import { Code, CodeLine } from "./code.tsx";

export default examples([
  {
    name: "With a name and a copy button",
    about: "The colors come from a highlighter that writes the `--fp-code-` tokens.",
    react: (
      <Code name="src/theme.ts" copy>
        <span style={{ color: "var(--fp-code-comment)" }}>
          {"/** The colors of a theme, by name. */"}
        </span>
        {"\n"}
        <span style={{ color: "var(--fp-code-keyword)" }}>export function</span>{" "}
        <span style={{ color: "var(--fp-code-function)" }}>read</span>
        {"(name: "}
        <span style={{ color: "var(--fp-code-type)" }}>string</span>
        {") {\n  "}
        <span style={{ color: "var(--fp-code-keyword)" }}>return</span>
        {" themes[name] ?? "}
        <span style={{ color: "var(--fp-code-string)" }}>{'"ember"'}</span>
        {";\n}"}
      </Code>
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
<span style="color:var(--fp-code-keyword)">export function</span> <span style="color:var(--fp-code-function)">read</span>(name: <span style="color:var(--fp-code-type)">string</span>) {
  <span style="color:var(--fp-code-keyword)">return</span> themes[name] ?? <span style="color:var(--fp-code-string)">"ember"</span>;
}</code></pre>
</div>`,
  },
  {
    name: "Output",
    about: "Nobody copies it, so it needs no head. It still needs a label.",
    react: (
      <Code
        label="What the build prints"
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
      <Code name="bag-comb.scad" copy>
        <CodeLine>slots = 3;</CodeLine>
        {"\n"}
        <CodeLine mark="marked">thickness = 4; // The thickest bag that fits</CodeLine>
        {"\n"}
        <CodeLine>layer = 0.2;</CodeLine>
      </Code>
    ),
    html: `<div class="fp-code">
  <div class="fp-code-head">
    <span class="fp-code-name">bag-comb.scad</span>
    <button type="button" class="fp-copy" aria-label="Copy bag-comb.scad" data-fp-copy="" data-fp-script>
      <span class="fp-copy-label">Copy</span>
      <span class="fp-copy-done" aria-hidden="true">Copied</span>
    </button>
  </div>
  <pre class="fp-code-body" role="group" aria-label="bag-comb.scad" tabindex="0"><code data-fp-copy-source><span class="fp-code-line">slots = 3;</span>
<span class="fp-code-line" data-mark="marked">thickness = 4; // The thickest bag that fits</span>
<span class="fp-code-line">layer = 0.2;</span></code></pre>
</div>`,
  },
  {
    name: "What changed",
    about: "The button copies the result, without the lines that were removed.",
    react: (
      <Code name="settings.json" copy>
        <CodeLine>{"{"}</CodeLine>
        {"\n"}
        <CodeLine mark="removed">{'  "theme": "dark",'}</CodeLine>
        {"\n"}
        <CodeLine mark="added">{'  "theme": "system",'}</CodeLine>
        {"\n"}
        <CodeLine mark="added">{'  "accent": "ember",'}</CodeLine>
        {"\n"}
        <CodeLine>{'  "density": "compact"'}</CodeLine>
        {"\n"}
        <CodeLine>{"}"}</CodeLine>
      </Code>
    ),
    html: `<div class="fp-code">
  <div class="fp-code-head">
    <span class="fp-code-name">settings.json</span>
    <button type="button" class="fp-copy" aria-label="Copy settings.json" data-fp-copy="" data-fp-script>
      <span class="fp-copy-label">Copy</span>
      <span class="fp-copy-done" aria-hidden="true">Copied</span>
    </button>
  </div>
  <pre class="fp-code-body" role="group" aria-label="settings.json" tabindex="0"><code data-fp-copy-source><span class="fp-code-line">{</span>
<span class="fp-code-line" data-mark="removed">  "theme": "dark",</span>
<span class="fp-code-line" data-mark="added">  "theme": "system",</span>
<span class="fp-code-line" data-mark="added">  "accent": "ember",</span>
<span class="fp-code-line">  "density": "compact"</span>
<span class="fp-code-line">}</span></code></pre>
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
        code={`# Parts
- Measure the bag before you change the comb. The slot has to be 0.4 mm wider than the thickest bag.
  - Print one slot first. It takes 9 minutes and shows if the clip of the bag holds.`}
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
  <pre class="fp-code-body"><code data-fp-copy-source><span class="fp-code-line"># Parts</span>
<span class="fp-code-line">- Measure the bag before you change the comb. The slot has to be 0.4 mm wider than the thickest bag.</span>
<span class="fp-code-line" style="--fp-code-indent:2">  - Print one slot first. It takes 9 minutes and shows if the clip of the bag holds.</span></code></pre>
</div>`,
  },
]);
