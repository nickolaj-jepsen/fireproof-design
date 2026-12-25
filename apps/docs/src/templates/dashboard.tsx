import {
  Button,
  Empty,
  Fact,
  Facts,
  Item,
  ItemList,
  List,
  ListEnd,
  ListRow,
  ListText,
  Link,
  Masthead,
  Notice,
  Panel,
  Panels,
  ProgressBar,
  SegmentedLink,
  SegmentedNav,
  State,
  Table,
} from "@fireproofed/design/react";

// Only what is wrong has a state, and so a color.
const services = [
  ["photos", "Photos", undefined, "Up", "12 days"],
  ["music", "Music", undefined, "Up", "12 days"],
  ["feeds", "Feeds", "failed", "Down", "20 min"],
  ["notes", "Notes", undefined, "Up", "3 days"],
] as const;

const disks = [
  ["system", 61, 256],
  ["photos", 3480, 4000],
  ["backup", 5210, 8000],
] as const;

/** The page needs `<html data-surface="panels" data-density="compact">`. */
export default function Dashboard() {
  return (
    <>
      <Masthead
        name="Closet"
        href="#"
        end={
          <SegmentedNav label="Machine">
            <SegmentedLink href="#closet" current>
              closet
            </SegmentedLink>
            <SegmentedLink href="#attic">attic</SegmentedLink>
          </SegmentedNav>
        }
      >
        <a href="#overview" aria-current="page">
          Overview
        </a>
        <a href="#backups">Backups</a>
        <a href="#logs">Logs</a>
      </Masthead>
      <main id="main">
        <h1 className="fp-visually-hidden">Overview of closet</h1>
        <Panels layout="grid">
          <Panel title="To fix" span="all">
            <Notice
              tone="danger"
              title="Feeds stopped 20 minutes ago"
              actions={
                <>
                  <Button variant="underline">Start it again</Button>
                  <Link href="#feeds-log">Read the log</Link>
                </>
              }
            >
              <p>It ran out of memory. Everything you had read is still marked as read.</p>
            </Notice>
          </Panel>

          <Panel title="Services" actions={<Button variant="underline">Update all</Button>}>
            <List columns="minmax(0, 1fr) 6rem 5rem">
              {services.map(([id, name, state, word, since]) => (
                <ListRow key={id} name={name} href={`#${id}`}>
                  <State state={state}>{word}</State>
                  <ListEnd>{since}</ListEnd>
                </ListRow>
              ))}
            </List>
          </Panel>

          <Panel title={<span id="disks">Disks</span>}>
            <Table labelledBy="disks">
              <thead>
                <tr>
                  <th scope="col">Disk</th>
                  <th scope="col" data-align="end">
                    Used
                  </th>
                  <th scope="col" data-align="end">
                    Size
                  </th>
                  <th scope="col">Full</th>
                </tr>
              </thead>
              <tbody>
                {disks.map(([name, used, size]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td data-align="end">{used} GB</td>
                    <td data-align="end">{size} GB</td>
                    <td>
                      <ProgressBar aria-label={`${name} is full`} value={used} max={size}>
                        {Math.round((used / size) * 100)}%
                      </ProgressBar>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Panel>

          <Panel title="Backups">
            <ItemList metaWidth="6rem">
              <Item
                name="Photos to attic"
                href="#backup-photos"
                meta={
                  <>
                    <span>Done</span>
                    <span>38 GB</span>
                    <time dateTime="2026-12-24T03:10">today 03:10</time>
                  </>
                }
              />
              <Item
                name="Notes to attic"
                href="#backup-notes"
                meta={
                  <>
                    <State state="warning">Late</State>
                    <span>120 MB</span>
                    <time dateTime="2026-12-21T03:10">Dec 21</time>
                  </>
                }
              />
            </ItemList>
          </Panel>

          <Panel title="Updates">
            <Empty title="Nothing to update">
              New versions show up here, checked every night at 4.
            </Empty>
          </Panel>

          <Panel title="Machine">
            <Facts>
              <Fact label="Memory" mono>
                21 of 32 GB
              </Fact>
              <Fact label="Load" mono>
                0.8
              </Fact>
              <Fact label="Temperature" mono>
                48 °C
              </Fact>
              <Fact label="Up for" mono>
                12 days
              </Fact>
            </Facts>
          </Panel>

          <Panel title="Lately">
            <List columns="4rem minmax(0, 1fr)">
              <ListRow name="09:41" code>
                <ListText>Feeds stopped, out of memory</ListText>
              </ListRow>
              <ListRow name="03:10" code>
                <ListText>Photos copied to attic</ListText>
              </ListRow>
            </List>
          </Panel>
        </Panels>
      </main>
    </>
  );
}
