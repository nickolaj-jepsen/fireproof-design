/** The gallery and its large view, used the way a reader does in a real browser. */
import type { Browser, Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { CHROMIUM } from "../scripts/chromium.ts";
import { enlarged, example, launch, openPage, settle } from "./browser.ts";

let browser: Browser;

const open = (body: string, options?: Parameters<typeof openPage>[2]): Promise<Page> =>
  openPage(browser, body, options);

describe.skipIf(!CHROMIUM)("gallery in a browser", () => {
  beforeAll(async () => {
    browser = await launch();
  });
  afterAll(() => browser?.close());

  describe("gallery", () => {
    const shown = async (page: Page) => {
      await settle(page);
      return page
        .locator(".fp-gallery-picture > img:visible")
        .evaluateAll((all: HTMLImageElement[]) => all.map((img) => img.alt));
    };
    const head = (page: Page) => page.locator("[data-fp-gallery-head] > p").allInnerTexts();

    /** The frame of the picture on show. The others are there as well, with nothing to see in them. */
    const FRAME =
      ".fp-gallery-set:visible > .fp-gallery-item:has(> .fp-gallery-thumb > input:checked) > .fp-gallery-picture";

    test("a small picture shows the large one, and nothing moves", async () => {
      const page = await open(await example("gallery", "Pictures of one part"));
      const height = () => page.locator(".fp-gallery").evaluate((e) => e.clientHeight);
      const before = await height();
      expect(await shown(page)).toEqual(["A yellow bar with 3 slots."]);
      await page.getByRole("radio", { name: "Side" }).click();
      expect(await shown(page)).toEqual(["The bar from its end, with 2 hooks behind it."]);
      await page.keyboard.press("ArrowRight");
      expect(await shown(page)).toEqual(["The bar with a bag in each slot."]);
      expect(await height()).toBe(before);
    });

    test("shows the first one when none is chosen", async () => {
      const html = await example("gallery", "Pictures of one part");
      const none = html.replaceAll(" checked", "");
      for (const script of ["/scripts/auto.js", "/none.js"]) {
        const page = await open(none, { script, files: { "/none.js": "" } });
        expect(await shown(page)).toEqual(["A yellow bar with 3 slots."]);
        expect(await page.locator(".fp-gallery-caption > p:visible").count()).toBe(1);
      }
      const page = await open(none);
      expect(await page.getByRole("radio", { name: "Front" }).isChecked()).toBe(true);
    });

    test("is the same without the script, and nothing moves when it comes", async () => {
      const html = `${await example("gallery", "Pictures of one part")}
${await example("gallery", "Photos in 2 sets")}`;
      const height = (page: Page) => page.evaluate(() => document.body.scrollHeight);
      const page = await open(html, { script: "/none.js", files: { "/none.js": "" } });
      expect(await height(page)).toBe(await height(await open(html)));
      await page.getByRole("radio", { name: "Side" }).click();
      await page.getByText("Night", { exact: true }).click();
      await page.getByRole("radio", { name: "Dunes" }).click();
      expect(await shown(page)).toEqual([
        "The bar from its end, with 2 hooks behind it.",
        "Dunes in the last light.",
      ]);
    });

    test("a choice among the buttons does not hide a set", async () => {
      const one = await example("gallery", "Pictures of one part");
      const choice = await example("segmented", "In a form");
      const page = await open(
        one.replace(
          "data-fp-gallery>",
          `data-fp-gallery><div class="fp-gallery-bar">${choice}</div>`,
        ),
      );
      await page.locator(".fp-gallery-bar input").last().check({ force: true });
      expect(await shown(page)).toEqual(["A yellow bar with 3 slots."]);
    });

    test("a finger on a picture goes to the next one, and on anything else in the frame it doesn't", async () => {
      const page = await open(await example("gallery", "Pictures of one part"));
      const drag = (on: string) =>
        page.locator(on).evaluate((target) => {
          const at = (clientX: number) => new Touch({ identifier: 1, target, clientX, clientY: 9 });
          const fire = (type: string, x: number, touches: Touch[]) =>
            target.dispatchEvent(
              new TouchEvent(type, { bubbles: true, touches, changedTouches: [at(x)] }),
            );
          fire("touchstart", 300, [at(300)]);
          fire("touchend", 100, []);
        });
      await page.locator(FRAME).evaluate((frame) => frame.append(document.createElement("canvas")));
      await drag("canvas");
      expect(await shown(page)).toEqual(["A yellow bar with 3 slots."]);
      await drag(".fp-gallery-picture > img:visible");
      expect(await shown(page)).toEqual(["The bar from its end, with 2 hooks behind it."]);
    });

    test("a picture that swipes and one that doesn't is up to its large view, not to its tag", async () => {
      const html = await example("gallery", "Pictures of one part");
      const swiped = async (inside: string, on: string, expand = true) => {
        const page = await open(
          html
            .replace(/(<div class="fp-gallery-picture">).*?<\/div>/, `$1${inside}</div>`)
            .replace(expand ? /$^/ : /<a class="fp-button"[\s\S]*?<\/a>/, ""),
        );
        await page.locator(`${FRAME} ${on}`).evaluate((target) => {
          const touch = (clientX: number) =>
            new Touch({ identifier: 1, target, clientX, clientY: 9 });
          const more = { bubbles: true, changedTouches: [touch(100)] };
          target.dispatchEvent(new TouchEvent("touchstart", { ...more, touches: [touch(300)] }));
          target.dispatchEvent(new TouchEvent("touchend", more));
        });
        return page.getByRole("radio", { name: "Side" }).isChecked();
      };
      const svg = `<svg viewBox="0 0 9 9"><path d="M0 0h9v9H0z"/></svg>`;
      expect(await swiped(`<figure><img src="data:," alt="A"></figure>`, "img")).toBe(true);
      expect(await swiped(svg, "path")).toBe(true);
      expect(await swiped(svg, "path", false)).toBe(false);
      expect(await swiped(`<div><img src="data:," alt="A"></div>`, "img", false)).toBe(false);
    });

    test("a picture element and a canvas have the place of a plain picture", async () => {
      const html = await example("gallery", "Photos in 2 sets");
      const size = 'width="800" height="1200"';
      const file = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' ${size.replaceAll('"', "'")}/>`;
      const things = [
        `<img src="${file}" ${size} alt="A">`,
        `<picture><img src="${file}" ${size} alt="A"></picture>`,
        `<canvas ${size}></canvas>`,
      ];
      const placeOf = async (thing: string, fit: string) => {
        const page = await open(
          html
            .replace('data-fit="cover"', fit)
            .replace(/(<div class="fp-gallery-picture">).*?<\/div>/, `$1${thing}</div>`),
        );
        return page
          .locator(FRAME)
          .evaluate((frame) =>
            [frame, frame.querySelector("img, canvas") ?? frame].map((e) =>
              Math.round(e.getBoundingClientRect().height),
            ),
          );
      };
      for (const fit of ["", 'data-fit="cover"']) {
        const [plain, ...others] = await Promise.all(things.map((thing) => placeOf(thing, fit)));
        expect(plain?.[1]).toBe(plain?.[0]);
        for (const other of others) expect(other).toEqual(plain);
      }
    });

    test("a lone picture has no small one, also with a script beside it", async () => {
      const html = await example("gallery", "Pictures of one part");
      const [item = ""] =
        /<div class="fp-gallery-item">[\s\S]*?<\/label>\s*<\/div>/.exec(html) ?? [];
      const page = await open(
        `<div class="fp-gallery" role="group" aria-label="A" data-fp-gallery><div class="fp-gallery-set">${item}<script></script></div></div>`,
      );
      expect(await page.locator(".fp-gallery-thumb").isVisible()).toBe(false);
      expect(await shown(page)).toEqual(["A yellow bar with 3 slots."]);
    });

    test("the large view leaves a popover open, and keeps the colors that a site sets", async () => {
      const page = await open(
        `<style>:root { --fp-bg: rgb(1, 2, 3); }</style><button type="button" popovertarget="pop">Open</button>
<div popover id="pop">${await example("gallery", "Pictures of one part")}</div>`,
        { head: `<script>document.documentElement.dataset.theme = "dark";</script>` },
      );
      await page.getByRole("button", { name: "Open" }).click();
      await page.getByRole("link", { name: "Expand" }).click();
      await enlarged(page);
      const view = page.locator("dialog[open]");
      expect(await view.evaluate((e) => getComputedStyle(e).backgroundColor)).toBe("rgb(1, 2, 3)");
      await page.keyboard.press("Escape");
      await expect.poll(() => view.count()).toBe(0);
      expect(await page.locator("#pop:popover-open").count()).toBe(1);
    });

    test("the large view counts only what it can show", async () => {
      const html = await example("gallery", "Pictures of one part");
      const links = /<a class="fp-button"[\s\S]*?<\/a>/g;
      let n = 0;
      const page = await open(html.replaceAll(links, (link) => (n++ === 1 ? "" : link)));
      await page.getByRole("link", { name: "Expand" }).click();
      await enlarged(page);
      expect((await head(page))[1]).toBe("1 of 2");
      await page.keyboard.press("ArrowRight");
      expect(await head(page)).toEqual([
        "In use, with 3 bags. The clip of a bag rests in the round end.",
        "2 of 2",
      ]);
    });

    test("the large view is in the language of the page, and gone when it is closed", async () => {
      const page = await open(await example("gallery", "In another language"));
      await page.getByRole("link", { name: "Vis stort" }).click();
      await page.getByRole("button", { name: "Næste billede" }).click();
      expect(await head(page)).toEqual(["Fra siden", "2 af 2"]);
      await page.getByRole("button", { name: "Luk" }).click();
      await expect.poll(() => page.locator("dialog").count()).toBe(0);
      await page.getByRole("link", { name: "Vis stort" }).click();
      expect(await head(page)).toEqual(["Fra siden", "2 af 2"]);
    });

    test("the large view looks like the part of the page it is from, and goes away with it", async () => {
      const html = await example("gallery", "In another language");
      const page = await open(`<div id="part" data-theme="dark" dir="rtl">${html}</div>`);
      await page.getByRole("link", { name: "Vis stort" }).click();
      const view = page.locator("dialog");
      const has = await view.evaluate((e: HTMLElement) => [
        e.lang,
        e.dir,
        getComputedStyle(e).backgroundColor,
      ]);
      const dark = await page.locator("#part").evaluate((part) => {
        part.style.background = "var(--fp-bg)";
        return getComputedStyle(part).backgroundColor;
      });
      expect(has).toEqual(["da", "rtl", dark]);
      await page.evaluate(() => document.querySelector("#part")?.remove());
      await expect.poll(() => view.count()).toBe(0);
    });

    test("the choice above shows one of the sets", async () => {
      const page = await open(await example("gallery", "Photos in 2 sets"));
      expect(await shown(page)).toEqual(["Fog between the hills of a fjord."]);
      await page.getByText("Night", { exact: true }).click();
      expect(await shown(page)).toEqual(["Lights on the water of a harbor."]);
    });

    test("the large view goes through the set, and leaves the last one chosen", async () => {
      const page = await open(await example("gallery", "Pictures of one part"));
      await page.getByRole("link", { name: "Expand" }).click();
      await enlarged(page);
      expect(await head(page)).toEqual([
        "The front. Each of the 3 slots has a round end.",
        "1 of 3",
      ]);
      await page.keyboard.press("ArrowLeft");
      expect((await head(page))[1]).toBe("3 of 3");
      // The ring is around the button that does the same as the key.
      const step = () =>
        page.evaluate(() => document.activeElement?.getAttribute("data-fp-gallery-step"));
      expect(await step()).toBe("-1");
      await page.getByRole("button", { name: "Next picture" }).click();
      await page.getByRole("button", { name: "Next picture" }).click();
      expect((await head(page))[1]).toBe("2 of 3");
      await page.keyboard.press("Escape");
      expect(await page.locator("dialog[open]").count()).toBe(0);
      expect(await shown(page)).toEqual(["The bar from its end, with 2 hooks behind it."]);
      // The link of the picture on show, and not the one that is hidden now.
      const focus = () =>
        page.evaluate(() => {
          const at = document.activeElement;
          return at?.checkVisibility() ? at.textContent : null;
        });
      await expect.poll(focus).toBe("Expand");
    });

    test("a click on a picture opens it, and one beside it closes it", async () => {
      const page = await open(await example("gallery", "Pictures of one part"));
      await page.locator(".fp-gallery-picture > img:visible").click();
      await enlarged(page);
      expect(await page.locator("dialog[open]").count()).toBe(1);
      await page.mouse.click(5, 400);
      expect(await page.locator("dialog[open]").count()).toBe(0);
    });

    test("a click on a drawing that has no size of its own keeps the large view open", async () => {
      const page = await open(await example("gallery", "Pictures of one part"));
      await page.getByRole("link", { name: "Expand" }).click();
      await enlarged(page);
      const large = page.locator("[data-fp-gallery-large] > img");
      await expect.poll(() => large.evaluate((e: HTMLImageElement) => e.naturalWidth)).not.toBe(0);
      const box = await large.boundingBox();
      if (!box) throw new Error("no picture");
      await page.mouse.click(box.x + box.width / 3, box.y + box.height / 2);
      expect(await page.locator("dialog[open]").count()).toBe(1);
    });

    test("the keyboard reaches the full size, and the arrows then move the picture", async () => {
      const html = await example("gallery", "Pictures of one part");
      const large = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="3000"/>')}`;
      const page = await open(html.replaceAll(/(<a [^>]*href=")[^"]+/g, `$1${large}`));
      await page.getByRole("link", { name: "Expand" }).focus();
      await page.keyboard.press("Enter");
      await enlarged(page);
      const zoom = page.getByRole("button", { name: "Full size" });
      await zoom.focus();
      await page.keyboard.press("Enter");
      expect(await zoom.getAttribute("aria-pressed")).toBe("true");
      const place = page.locator("[data-fp-gallery-large]");
      const left = () => place.evaluate((e) => e.scrollLeft);
      const before = await left();
      await page.keyboard.press("ArrowRight");
      await expect.poll(left).toBeGreaterThan(before);
      expect((await head(page))[1]).toBe("1 of 3");
      await page.keyboard.press("Enter");
      expect(await zoom.getAttribute("aria-pressed")).toBe("false");
      await page.keyboard.press("ArrowRight");
      expect((await head(page))[1]).toBe("2 of 3");
    });
  });
});
