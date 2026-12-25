import {
  Footer,
  Intro,
  Link,
  Masthead,
  Page,
  PageMain,
  ThemePicker,
} from "@fireproofed/design/react";

/** The one page where a joke is welcome. What happened and the way on still come first. */
export default function NotFound() {
  return (
    <>
      <Masthead name="Slow Weather" href="#">
        <a href="#wallpapers">Wallpapers</a>
        <a href="#collections">Collections</a>
        <a href="#about">About</a>
      </Masthead>
      <Page>
        <PageMain>
          <Intro
            title="This page is not here"
            lead="It may have moved, or the address has a typo. It may also have left with the ferry."
            actions={<Link href="#wallpapers">See all wallpapers</Link>}
          />
          <picture>
            <img src="/pictures/night-ferry.svg" alt="" width={1200} height={800} />
          </picture>
        </PageMain>
      </Page>
      <Footer end={<ThemePicker />}>Error 404</Footer>
    </>
  );
}
