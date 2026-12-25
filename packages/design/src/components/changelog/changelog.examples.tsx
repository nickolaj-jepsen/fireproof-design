import { examples } from "../../contract.ts";
import { Prose } from "../prose/prose.tsx";
import { State } from "../state/state.tsx";
import { Change, Changelog, Changes, Release } from "./changelog.tsx";

export default examples([
  {
    name: "Versions and what changed",
    about: "A breaking change comes first and says what to do.",
    react: (
      <Changelog>
        <Release version="2.0.0" date="2026-12-12" id="v2.0.0">
          <Changes kind="Changed">
            <Change breaking>
              The neck is measured inside the throat. Take 0.4 off the number you used before.
            </Change>
            <Change>The strip is 2 mm thicker, so it no longer bends between the ties.</Change>
          </Changes>
          <Changes kind="Added">
            <Change>
              <code>tilt</code> sets how far the slots lean back.
            </Change>
          </Changes>
        </Release>
        <Release version="1.1.0" date="2026-11-30" id="v1.1.0">
          <Changes kind="Fixed">
            <Change>The last slot was 1 mm narrower than the rest.</Change>
          </Changes>
        </Release>
      </Changelog>
    ),
    html: `<div class="fp-changelog">
  <section class="fp-changelog-release" id="v2.0.0">
    <h3 class="fp-changelog-title"><span class="fp-changelog-version">2.0.0</span><time class="fp-changelog-date" datetime="2026-12-12">2026-12-12</time></h3>
    <div class="fp-changelog-group">
      <h4 class="fp-changelog-kind">Changed</h4>
      <ul>
        <li><strong>Breaking:</strong> The neck is measured inside the throat. Take 0.4 off the number you used before.</li>
        <li>The strip is 2 mm thicker, so it no longer bends between the ties.</li>
      </ul>
    </div>
    <div class="fp-changelog-group">
      <h4 class="fp-changelog-kind">Added</h4>
      <ul>
        <li><code>tilt</code> sets how far the slots lean back.</li>
      </ul>
    </div>
  </section>
  <section class="fp-changelog-release" id="v1.1.0">
    <h3 class="fp-changelog-title"><span class="fp-changelog-version">1.1.0</span><time class="fp-changelog-date" datetime="2026-11-30">2026-11-30</time></h3>
    <div class="fp-changelog-group">
      <h4 class="fp-changelog-kind">Fixed</h4>
      <ul>
        <li>The last slot was 1 mm narrower than the rest.</li>
      </ul>
    </div>
  </section>
</div>`,
  },
  {
    name: "Not out yet, and without kinds",
    about: "A version with only a few changes needs no groups.",
    react: (
      <Changelog>
        <Release
          version="Unreleased"
          note={<State variant="tag">Not yet installable</State>}
          id="unreleased"
        >
          <Changes>
            <Change>
              <code>agents update</code> starts in half the time.
            </Change>
          </Changes>
        </Release>
        <Release version="0.10.0-beta.2" date="2026-12-01" id="v0.10.0-beta.2">
          <Changes>
            <Change>The list of sessions says which terminal each one is in.</Change>
            <Change>A theme can be set for one project.</Change>
          </Changes>
        </Release>
      </Changelog>
    ),
    html: `<div class="fp-changelog">
  <section class="fp-changelog-release" id="unreleased">
    <h3 class="fp-changelog-title"><span class="fp-changelog-version">Unreleased</span><span class="fp-state" data-variant="tag">Not yet installable</span></h3>
    <div class="fp-changelog-group">
      <ul>
        <li><code>agents update</code> starts in half the time.</li>
      </ul>
    </div>
  </section>
  <section class="fp-changelog-release" id="v0.10.0-beta.2">
    <h3 class="fp-changelog-title"><span class="fp-changelog-version">0.10.0-beta.2</span><time class="fp-changelog-date" datetime="2026-12-01">2026-12-01</time></h3>
    <div class="fp-changelog-group">
      <ul>
        <li>The list of sessions says which terminal each one is in.</li>
        <li>A theme can be set for one project.</li>
      </ul>
    </div>
  </section>
</div>`,
  },
  {
    name: "From a Markdown file",
    about: "The text of each version is small prose, just as the file has it.",
    react: (
      <Changelog>
        <Release version="0.2.0" date="2026-12-25" id="v0.2.0">
          <Prose size="small">
            <ul>
              <li>
                <strong>Breaking:</strong> a plugin is looked up in <code>plugins/</code>, and no
                longer in <code>apps/</code>. Move yours before you update.
              </li>
              <li>The log names the provider and its error when a sign-in fails.</li>
            </ul>
          </Prose>
        </Release>
      </Changelog>
    ),
    html: `<div class="fp-changelog">
  <section class="fp-changelog-release" id="v0.2.0">
    <h3 class="fp-changelog-title"><span class="fp-changelog-version">0.2.0</span><time class="fp-changelog-date" datetime="2026-12-25">2026-12-25</time></h3>
    <div class="fp-prose" data-size="small">
      <ul>
        <li><strong>Breaking:</strong> a plugin is looked up in <code>plugins/</code>, and no longer in <code>apps/</code>. Move yours before you update.</li>
        <li>The log names the provider and its error when a sign-in fails.</li>
      </ul>
    </div>
  </section>
</div>`,
  },
]);
