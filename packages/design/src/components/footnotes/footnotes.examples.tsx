import { examples } from "../../contract.ts";
import { Link } from "../link/link.tsx";
import { Footnote, FootnoteRef, Footnotes } from "./footnotes.tsx";

export default examples([
  {
    name: "Notes under a text",
    about: "The number goes to the note, and the arrow goes back.",
    react: (
      <article>
        <p style={{ maxWidth: "var(--fp-measure)" }}>
          Fog on the fjord was taken before the first ferry.
          <FootnoteRef note="ferry" n={1} /> The colors are as the camera saw them, apart from the
          red roof
          <FootnoteRef note="roof" n={2} /> at the end of the pier.
        </p>
        <Footnotes>
          <Footnote id="ferry">
            It leaves at 6:40 in winter. The <Link href="#timetable">timetable</Link> changes in
            April.
          </Footnote>
          <Footnote id="roof">
            It was painted over a week later, so this may be the last picture of it. The new one is
            gray.
          </Footnote>
        </Footnotes>
      </article>
    ),
    html: `<article>
  <p style="max-width:var(--fp-measure)">Fog on the fjord was taken before the first ferry.<sup class="fp-footnotes-ref"><a id="ferry-ref" href="#ferry" aria-label="Note 1">1</a></sup> The colors are as the camera saw them, apart from the red roof<sup class="fp-footnotes-ref"><a id="roof-ref" href="#roof" aria-label="Note 2">2</a></sup> at the end of the pier.</p>
  <section class="fp-footnotes" id="footnotes" aria-labelledby="footnotes-label">
    <h2 class="fp-visually-hidden" id="footnotes-label">Footnotes</h2>
    <ol>
      <li id="ferry">It leaves at 6:40 in winter. The <a class="fp-link" href="#timetable">timetable</a> changes in April.<a class="fp-footnotes-back" href="#ferry-ref"><span class="fp-visually-hidden">Back to the text</span></a></li>
      <li id="roof">It was painted over a week later, so this may be the last picture of it. The new one is gray.<a class="fp-footnotes-back" href="#roof-ref"><span class="fp-visually-hidden">Back to the text</span></a></li>
    </ol>
  </section>
</article>`,
  },
]);
