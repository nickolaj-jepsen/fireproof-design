import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { List, ListEnd, ListRow, ListText } from "../list/list.tsx";
import { Notice } from "../notice/notice.tsx";
import { Prose } from "./prose.tsx";

/** A small drawing for the example with a picture, in the place of a photo. */
const picture =
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20672%20252%22%3E%3Cpath%20fill%3D%22%235f7f93%22%20d%3D%22M0%200h672v252H0z%22%2F%3E%3Cpath%20fill%3D%22%2386a3b0%22%20d%3D%22M0%2096l96-52%2084%2040%20120-70%20132%2084%2096-40%20144%2062v132H0z%22%2F%3E%3Cpath%20fill%3D%22%2347616f%22%20d%3D%22M0%20160l140-54%20118%2048%20150-70%20264%2090v78H0z%22%2F%3E%3Cpath%20fill%3D%22%232c3f4a%22%20d%3D%22M0%20206h672v46H0z%22%2F%3E%3C%2Fsvg%3E";

export default examples([
  {
    name: "An article",
    about: "Plain HTML inside, with no classes. This is what Markdown gives.",
    react: (
      <Prose>
        <p>
          The bag comb is a strip that <a href="#zip-ties">zip-ties</a> to a perforated steel panel
          and holds 6 bags of 50 to 80 l. Print the <strong>test piece</strong> first. It has 3
          throats, and one of them holds your bags without tearing the film.
        </p>
        <h2>Print it</h2>
        <p>
          Set <code>neck</code> to the width you picked, then slice the part as it is. It needs{" "}
          <em>no supports</em>.
        </p>
        <ol>
          <li>Turn the strip on its back.</li>
          <li>
            Use 4 walls:
            <ul>
              <li>PETG for a garage</li>
              <li>PLA for anywhere warm and dry</li>
            </ul>
          </li>
          <li>Print at 0.2 mm.</li>
        </ol>
        <h3>From the command line</h3>
        <p>
          Press <kbd>Ctrl</kbd> <kbd>C</kbd> to stop it.
        </p>
        <pre>
          <code>{"openscad -o comb.stl \\\n  -D neck=4.0 comb.scad"}</code>
        </pre>
        <h2>Hang it</h2>
        <blockquote>
          <p>Leave 2 cm above the bags, or you can't get the last one out.</p>
        </blockquote>
        <ul>
          <li>A tie at each end is enough for empty bags.</li>
          <li>
            Add one in the middle for full ones. A strip that hangs from its ends bends, and the
            throats open.
          </li>
        </ul>
      </Prose>
    ),
    html: `<div class="fp-prose">
  <p>The bag comb is a strip that <a href="#zip-ties">zip-ties</a> to a perforated steel panel and holds 6 bags of 50 to 80 l. Print the <strong>test piece</strong> first. It has 3 throats, and one of them holds your bags without tearing the film.</p>
  <h2>Print it</h2>
  <p>Set <code>neck</code> to the width you picked, then slice the part as it is. It needs <em>no supports</em>.</p>
  <ol>
    <li>Turn the strip on its back.</li>
    <li>Use 4 walls:
      <ul>
        <li>PETG for a garage</li>
        <li>PLA for anywhere warm and dry</li>
      </ul>
    </li>
    <li>Print at 0.2 mm.</li>
  </ol>
  <h3>From the command line</h3>
  <p>Press <kbd>Ctrl</kbd> <kbd>C</kbd> to stop it.</p>
  <pre><code>openscad -o comb.stl \\
  -D neck=4.0 comb.scad</code></pre>
  <h2>Hang it</h2>
  <blockquote>
    <p>Leave 2 cm above the bags, or you can't get the last one out.</p>
  </blockquote>
  <ul>
    <li>A tie at each end is enough for empty bags.</li>
    <li>Add one in the middle for full ones. A strip that hangs from its ends bends, and the throats open.</li>
  </ul>
</div>`,
  },
  {
    name: "Pictures, tables and the rest",
    react: (
      <Prose>
        <figure>
          <img src={picture} alt="Hills behind each other, paler the further away" />
          <figcaption>Fog on the fjord, before the first ferry.</figcaption>
        </figure>
        <h3>Sizes</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>For</th>
              <th align="right">Width</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>4K</td>
              <td>A monitor or a TV</td>
              <td align="right">3840</td>
            </tr>
            <tr>
              <td>Phone</td>
              <td>A lock screen</td>
              <td align="right">1440</td>
            </tr>
          </tbody>
        </table>
        <h4>Still to do</h4>
        <ul className="contains-task-list">
          <li className="task-list-item">
            <label>
              <input type="checkbox" defaultChecked disabled /> Crop it for a phone
            </label>
          </li>
          <li className="task-list-item">
            <label>
              <input type="checkbox" disabled /> Write down which pier it was
            </label>
          </li>
        </ul>
        <hr />
        <dl>
          <dt>Grain</dt>
          <dd>The noise a film leaves in a picture.</dd>
          <dt>Halation</dt>
          <dd>The red glow around a bright light.</dd>
        </dl>
        <details open>
          <summary>How it was made</summary>
          <p>
            One exposure of 1/60 s, with H<sub>2</sub>O all over the lens.
          </p>
        </details>
      </Prose>
    ),
    html: `<div class="fp-prose">
  <figure>
    <img src="${picture}" alt="Hills behind each other, paler the further away">
    <figcaption>Fog on the fjord, before the first ferry.</figcaption>
  </figure>
  <h3>Sizes</h3>
  <table>
    <thead>
      <tr><th>Name</th><th>For</th><th align="right">Width</th></tr>
    </thead>
    <tbody>
      <tr><td>4K</td><td>A monitor or a TV</td><td align="right">3840</td></tr>
      <tr><td>Phone</td><td>A lock screen</td><td align="right">1440</td></tr>
    </tbody>
  </table>
  <h4>Still to do</h4>
  <ul class="contains-task-list">
    <li class="task-list-item"><label><input type="checkbox" checked disabled> Crop it for a phone</label></li>
    <li class="task-list-item"><label><input type="checkbox" disabled> Write down which pier it was</label></li>
  </ul>
  <hr>
  <dl>
    <dt>Grain</dt>
    <dd>The noise a film leaves in a picture.</dd>
    <dt>Halation</dt>
    <dd>The red glow around a bright light.</dd>
  </dl>
  <details open>
    <summary>How it was made</summary>
    <p>One exposure of 1/60 s, with H<sub>2</sub>O all over the lens.</p>
  </details>
</div>`,
  },
  {
    name: "Components inside",
    about: "They keep their own look. Prose only sets the space between them.",
    react: (
      <Prose>
        <p>Every part has its files on its page, with the source beside them.</p>
        <Notice tone="warning" title="Not yet printed">
          <p>The model builds, but no one has held one.</p>
          <p>Sizes may change.</p>
        </Notice>
        <List>
          <ListRow name="Bag comb" href="#comb">
            <ListText>Keeps 6 bags apart on a pegboard</ListText>
            <ListEnd>2026-11-30</ListEnd>
          </ListRow>
          <ListRow name="Cable clip" href="#clip">
            <ListText>Holds one cable to the edge of a desk</ListText>
            <ListEnd>2026-10-04</ListEnd>
          </ListRow>
        </List>
        <p>
          <Button href="#all">See all the parts</Button>
        </p>
      </Prose>
    ),
    html: `<div class="fp-prose">
  <p>Every part has its files on its page, with the source beside them.</p>
  <div class="fp-notice" data-tone="warning">
    <p class="fp-notice-title">Not yet printed</p>
    <p>The model builds, but no one has held one.</p>
    <p>Sizes may change.</p>
  </div>
  <ul role="list" class="fp-list">
    <li class="fp-list-row">
      <a class="fp-list-name" href="#comb">Bag comb</a>
      <span class="fp-list-text">Keeps 6 bags apart on a pegboard</span>
      <span class="fp-list-end">2026-11-30</span>
    </li>
    <li class="fp-list-row">
      <a class="fp-list-name" href="#clip">Cable clip</a>
      <span class="fp-list-text">Holds one cable to the edge of a desk</span>
      <span class="fp-list-end">2026-10-04</span>
    </li>
  </ul>
  <p><a class="fp-button" href="#all">See all the parts</a></p>
</div>`,
  },
  {
    name: "Small",
    about: "In a panel or an app, at the size of the interface around it.",
    react: (
      <Prose size="small">
        <h2>What changed</h2>
        <p>
          The settings have a page of their own, and <code>agents update</code> starts in half the
          time.
        </p>
        <h3>Before you update</h3>
        <ul>
          <li>Close the sessions that are open.</li>
          <li>
            Read <a href="#notes">the notes</a> on the new folder.
          </li>
        </ul>
        <h2>What is next</h2>
        <p>One list for every project.</p>
      </Prose>
    ),
    html: `<div class="fp-prose" data-size="small">
  <h2>What changed</h2>
  <p>The settings have a page of their own, and <code>agents update</code> starts in half the time.</p>
  <h3>Before you update</h3>
  <ul>
    <li>Close the sessions that are open.</li>
    <li>Read <a href="#notes">the notes</a> on the new folder.</li>
  </ul>
  <h2>What is next</h2>
  <p>One list for every project.</p>
</div>`,
  },
  {
    name: "Footnotes from Markdown",
    about: "The markup GitHub-flavored Markdown gives, with no classes of ours.",
    react: (
      <Prose>
        <p>
          The ferry leaves at 6:40 in winter,
          <sup>
            <a
              href="#user-content-fn-ferry"
              id="user-content-fnref-ferry"
              data-footnote-ref=""
              aria-describedby="footnote-label"
            >
              1
            </a>
          </sup>{" "}
          and the light is best 20 minutes before that.
        </p>
        <section data-footnotes="" className="footnotes">
          <h2 className="sr-only" id="footnote-label">
            Footnotes
          </h2>
          <ol>
            <li id="user-content-fn-ferry">
              <p>
                Not on Sundays, when the <a href="#timetable">first one</a> is at 9:10.{" "}
                <a
                  href="#user-content-fnref-ferry"
                  data-footnote-backref=""
                  aria-label="Back to reference 1"
                  className="data-footnote-backref"
                >
                  ↩
                </a>
              </p>
            </li>
          </ol>
        </section>
      </Prose>
    ),
    html: `<div class="fp-prose">
  <p>The ferry leaves at 6:40 in winter,<sup><a href="#user-content-fn-ferry" id="user-content-fnref-ferry" data-footnote-ref aria-describedby="footnote-label">1</a></sup> and the light is best 20 minutes before that.</p>
  <section data-footnotes class="footnotes">
    <h2 class="sr-only" id="footnote-label">Footnotes</h2>
    <ol>
      <li id="user-content-fn-ferry">
        <p>Not on Sundays, when the <a href="#timetable">first one</a> is at 9:10. <a href="#user-content-fnref-ferry" data-footnote-backref aria-label="Back to reference 1" class="data-footnote-backref">↩</a></p>
      </li>
    </ol>
  </section>
</div>`,
  },
]);
