import {
  Code,
  Contents,
  Footer,
  Footnote,
  FootnoteRef,
  Footnotes,
  Intro,
  Masthead,
  Notice,
  Page,
  PageMain,
  PageRail,
  Pager,
  PagerLink,
  Plate,
  Prose,
  ThemePicker,
} from "@fireproofed/design/react";
import { highlight } from "../lib/markdown.ts";

const headings = [
  { depth: 2, slug: "why", text: "Why it warps" },
  { depth: 2, slug: "settings", text: "The settings that helped" },
  { depth: 2, slug: "glue", text: "What about glue?" },
];

export default function Article() {
  return (
    <>
      <Masthead name="Small Parts" href="#">
        <a href="#parts">Parts</a>
        <a href="#notes" aria-current="page">
          Notes
        </a>
      </Masthead>
      <Page as="main" id="main">
        <Intro
          title="Long, flat prints without the curl"
          lead="Changing 2 settings fixed nearly all of it. The rest was a draft from the window."
          meta={
            <>
              <time dateTime="2026-12-09">Dec 9, 2026</time>
              <span>4 min</span>
            </>
          }
        />
        <PageRail as="div">
          <Contents headings={headings} />
        </PageRail>
        <PageMain as="div">
          <Prose as="article">
            <p>
              The bag comb is 180 mm long and 4 mm thick, which is close to the worst shape there
              is. The first 5 all came off the bed like a slice of dry bread.
            </p>
            <Plate
              src="/pictures/bag-comb.svg"
              alt="Line drawing of a flat bar with 6 slots along the top"
              width={600}
              height={400}
              loading="eager"
              caption="The comb. Each slot holds the neck of one bag."
            />
            <h2 id="why">Why it warps</h2>
            <p>
              Plastic shrinks as it cools. The top layers are still warm when the bottom ones have
              set, so they pull the ends up. The longer the part, the more there is to pull.
              <FootnoteRef note="shrink" n={1} />
            </p>
            <h2 id="settings">The settings that helped</h2>
            <p>
              A wide brim holds the ends down, and a slow first layer gives it time to stick. I also
              turned the fan off for the first 4 layers:
            </p>
            <Code
              name="bag-comb.ini"
              copy
              lang="ini"
              code={"brim_width = 8\nfirst_layer_speed = 15\ndisable_fan_first_layers = 4"}
              highlight={highlight}
            />
            <Notice tone="warning">
              <p>
                A brim this wide leaves a sharp edge. Run a knife along it before the comb meets a
                plastic bag.
              </p>
            </Notice>
            <h2 id="glue">What about glue?</h2>
            <p>
              It works, and then you have glue on the bed. With the brim I haven’t needed it for the
              last 11 combs.
            </p>
          </Prose>
          <Footnotes>
            <Footnote id="shrink">
              About 0.3% for PLA. That is half a millimeter here, and enough to lift an end off the
              bed.
            </Footnote>
          </Footnotes>
          <Pager aria-label="Notes">
            <PagerLink rel="prev" href="#magnets">
              Magnets without glue
            </PagerLink>
            <PagerLink rel="next" href="#threads">
              Threads that fit the first time
            </PagerLink>
          </Pager>
        </PageMain>
      </Page>
      <Footer links={<a href="#feed">Feed</a>} end={<ThemePicker />}>
        Text and pictures are CC0.
      </Footer>
    </>
  );
}
