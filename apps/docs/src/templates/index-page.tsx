import {
  Filter,
  FilterNone,
  Footer,
  Grid,
  GridTile,
  Intro,
  List,
  ListEnd,
  ListRow,
  ListText,
  Masthead,
  Page,
  PageMain,
  Section,
  ThemePicker,
} from "@fireproofed/design/react";

const wallpapers = [
  ["fog-on-the-fjord", "Fog on the fjord", "2026-12-18"],
  ["night-ferry", "Night ferry", "2026-12-11"],
  ["roofs-in-rain", "Roofs in rain", "2026-12-02"],
  ["harbor-in-march", "Harbor in March", "2026-11-24"],
  ["last-light-on-the-dunes", "Last light on the dunes", "2026-11-15"],
  ["first-snow", "First snow", "2026-11-09"],
  ["pines-at-blue-hour", "Pines at blue hour", "2026-10-30"],
  ["field-after-harvest", "Field after harvest", "2026-10-12"],
] as const;

const collections = [
  ["By the water", "Harbors, ferries and fog", 14],
  ["After dark", "Easy on the eyes at night", 9],
  ["Hardly anything", "One shape and a lot of sky", 11],
] as const;

export default function IndexPage() {
  return (
    <>
      <Masthead name="Slow Weather" href="#">
        <a href="#wallpapers" aria-current="page">
          Wallpapers
        </a>
        <a href="#collections">Collections</a>
        <a href="#about">About</a>
      </Masthead>
      <Page>
        <PageMain>
          <Intro
            title="Wallpapers of quiet places"
            lead="Drawn in flat color, and free to download in 4K."
          />
          <Section
            id="wallpapers"
            title="Wallpapers"
            count={wallpapers.length}
            end={<Filter list="all" things="wallpapers" url="q" none={false} />}
          >
            <Grid id="all">
              {wallpapers.map(([file, name, date], i) => (
                <GridTile
                  key={file}
                  name={name}
                  href={`#${file}`}
                  meta={<time dateTime={date}>{date}</time>}
                  picture={
                    <img
                      src={`/pictures/${file}.svg`}
                      alt=""
                      width={1200}
                      height={800}
                      loading={i < 3 ? "eager" : "lazy"}
                    />
                  }
                />
              ))}
            </Grid>
            <FilterNone things="wallpapers" />
          </Section>
          <Section id="collections" title="Collections" count={collections.length}>
            <List>
              {collections.map(([name, text, count]) => (
                <ListRow key={name} name={name} href="#collections">
                  <ListText>{text}</ListText>
                  <ListEnd>{count}</ListEnd>
                </ListRow>
              ))}
            </List>
          </Section>
        </PageMain>
      </Page>
      <Footer links={<a href="#feed">Feed</a>} end={<ThemePicker />}>
        Free for any use, also without a credit.
      </Footer>
    </>
  );
}
