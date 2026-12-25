import {
  Action,
  Breadcrumb,
  Breadcrumbs,
  CopyButton,
  Details,
  Fact,
  Facts,
  FileRow,
  Files,
  Button,
  Footer,
  Gallery,
  Intro,
  Link,
  Masthead,
  Page,
  PageMain,
  PageRail,
  Pager,
  PagerLink,
  Plate,
  Prose,
  Section,
  State,
  Table,
  ThemePicker,
} from "@fireproofed/design/react";

const files = [
  ["bag-comb.3mf", "248 kB"],
  ["bag-comb.stl", "1.1 MB"],
  ["bag-comb.scad", "6 kB"],
] as const;

const settings = [
  ["slots", "6", "How many bags it holds"],
  ["pitch", "28", "Millimeters from one slot to the next"],
  ["neck", "7", "How wide a gathered bag is where the slot grips it"],
] as const;

export default function ItemPage() {
  return (
    <>
      <Masthead name="Small Parts" href="#">
        <a href="#parts" aria-current="true">
          Parts
        </a>
        <a href="#notes">Notes</a>
      </Masthead>
      <Page as="main" id="main">
        <Intro
          breadcrumbs={
            <Breadcrumbs>
              <Breadcrumb href="#parts">Parts</Breadcrumb>
              <Breadcrumb>Bag comb</Breadcrumb>
            </Breadcrumbs>
          }
          title="Bag comb"
          lead="Holds 6 open bags by the neck, so they hang closed on the inside of a cupboard door."
          meta={<State state="done">Printed and tested</State>}
          actions={
            <>
              <Action icon="download" href="#bag-comb.3mf" note="248 kB">
                Download for the slicer
              </Action>
              <Link href="#files">All files</Link>
              <Link href="https://example.com/source" external>
                Source
              </Link>
            </>
          }
        />
        <PageMain as="div">
          <Gallery label="Pictures of the bag comb">
            <Plate
              id="front"
              src="/pictures/bag-comb.svg"
              alt="Line drawing of a flat bar with 6 slots along the top"
              width={600}
              height={400}
              loading="eager"
              caption="From the front, with the width of one slot"
            />
            <Plate
              id="clip"
              src="/pictures/cable-clip.svg"
              alt="Line drawing of a small clip on a flat base"
              width={600}
              height={400}
              loading="eager"
              caption="The clip that holds it to the door"
            />
          </Gallery>

          <Section id="print" title="Print it">
            <Prose>
              <p>
                Lay it flat with the slots up. It needs no supports. Use a brim of 8 mm, or the ends
                lift off the bed.
              </p>
              <p>
                It hangs on 2 screws, 4 mm or thinner. Tape works too, but only for bags lighter
                than rice.
              </p>
            </Prose>
          </Section>

          <Section id="files" title="Files" count={files.length}>
            <Files>
              {files.map(([name, size]) => (
                <FileRow
                  key={name}
                  name={name}
                  href={`#${name}`}
                  size={size}
                  actions={
                    <>
                      <CopyButton variant="icon" value={`https://example.com/${name}`}>
                        {`Copy the link to ${name}`}
                      </CopyButton>
                      <Button
                        variant="icon"
                        icon="download"
                        href={`#${name}`}
                        download
                        title="Download"
                      >
                        {`Download ${name}`}
                      </Button>
                    </>
                  }
                />
              ))}
            </Files>
          </Section>

          <Section id="settings" title="Settings">
            <Details summary="Change its size in OpenSCAD">
              <Table id="settings-table" caption="Settings at the top of bag-comb.scad">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Default</th>
                    <th scope="col">What it does</th>
                  </tr>
                </thead>
                <tbody>
                  {settings.map(([name, value, text]) => (
                    <tr key={name}>
                      <th scope="row">
                        <code>{name}</code>
                      </th>
                      <td data-align="end">{value}</td>
                      <td>{text}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Details>
          </Section>

          <Pager label="Parts">
            <PagerLink rel="prev" href="#lamp-foot">
              Lamp foot
            </PagerLink>
            <PagerLink rel="next" href="#cable-clip">
              Cable clip
            </PagerLink>
          </Pager>
        </PageMain>
        <PageRail as="div">
          <Facts layout="stack">
            <Fact label="Size" mono>
              180 × 42 × 4 mm
            </Fact>
            <Fact label="Weight" mono>
              21 g
            </Fact>
            <Fact label="Material">PLA or PETG</Fact>
            <Fact label="Layer height" mono>
              0.2 mm
            </Fact>
            <Fact label="Changed" mono>
              <time dateTime="2026-12-09">2026-12-09</time>
            </Fact>
          </Facts>
        </PageRail>
      </Page>
      <Footer end={<ThemePicker />}>The parts are CC0. Do what you like with them.</Footer>
    </>
  );
}
