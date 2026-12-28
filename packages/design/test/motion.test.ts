/** What unrolls, slides and moves, in a real browser. */
import type { Browser, Locator, Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { CHROMIUM } from "../scripts/chromium.ts";
import { boxes, enlarged, example, launch, openPage, settle } from "./browser.ts";

let browser: Browser;

const open = (body: string, options?: Parameters<typeof openPage>[2]): Promise<Page> =>
  openPage(browser, body, options);

describe.skipIf(!CHROMIUM)("motion in a browser", () => {
  beforeAll(async () => {
    browser = await launch();
  });
  afterAll(() => browser?.close());

  describe("what opens and closes", () => {
    /** A page past its first colors, where each fade stops at its start until it is let go. */
    const ready = async (html: string) => {
      const page = await open(html);
      await page.waitForTimeout(350);
      return page;
    };
    const shown = (page: Page) =>
      page
        .locator(".fp-gallery-picture > img:visible")
        .evaluateAll((all: HTMLImageElement[]) => all.map((img) => img.alt));
    /**
     * What is under way on this element and its parts, right after a click on `target`, by the part and the property.
     * The page does both at once, because on a busy machine a short transition can be over before a second call.
     */
    const under = (target: Locator, selector: string) =>
      target.evaluate((element, selector) => {
        (element as HTMLElement).click();
        const root = document.querySelector(selector)!;
        return document
          .getAnimations()
          .flatMap((a) => {
            if (!(a.effect instanceof KeyframeEffect) || !root.contains(a.effect.target)) return [];
            const what = a instanceof CSSTransition ? a.transitionProperty : "keyframes";
            return [`${a.effect.pseudoElement ?? ""} ${what}`.trim()];
          })
          .toSorted();
      }, selector);

    test("unrolls, and stays on top and out of reach until it has rolled up", async () => {
      const page = await ready(
        `${await example("menu", "Actions for one thing")}${await example("popover", "Something to copy")}`,
      );
      for (const [name, root] of [
        ["Actions", ".fp-menu"],
        ["Install Ember", ".fp-popover"],
      ] as const) {
        expect(await under(page.getByRole("button", { name, exact: true }), root)).toEqual(
          expect.arrayContaining(["--_sheet-line", "--_sheet-open"]),
        );
        await settle(page);
        const now = () =>
          page.locator(root).evaluate((e) => {
            const { left, top, width } = e.getBoundingClientRect();
            const { display, overlay } = getComputedStyle(e) as CSSStyleDeclaration & {
              overlay: string;
            };
            const open = +getComputedStyle(e).getPropertyValue("--_sheet-open");
            const hit = e.contains(document.elementFromPoint(left + width / 2, top + 20));
            return { left, top, shown: display !== "none", overlay, open, hit };
          });
        const opened = await now();
        expect(opened).toMatchObject({ shown: true, overlay: "auto", open: 1, hit: true });
        // At the moment of closing, before the browser has drawn anything.
        const closing = await page
          .locator(root)
          .evaluate((e) => {
            (e as HTMLElement).hidePopover();
            for (const a of e.getAnimations()) {
              a.pause();
              a.currentTime = 60;
            }
          })
          .then(now);
        expect(closing).toMatchObject({ left: opened.left, top: opened.top });
        expect(closing).toMatchObject({ shown: true, overlay: "auto", hit: false });
        expect(closing.open).toBeLessThan(1);
        await page.evaluate(() => {
          for (const a of document.getAnimations()) a.finish();
        });
        expect((await now()).shown).toBe(false);
      }
    });

    test("a menu unrolls from the corner by its button, also from right to left", async () => {
      const page = await ready(
        `<div id="place" style="position:fixed">${await example("menu", "Actions for one thing")}</div>`,
      );
      /** What is cut off on each side when only half of the hairline is there, and then half of the sheet. */
      const cut = (place: string, dir: string) =>
        page.locator("#place").evaluate(
          async (e, [place, dir]) => {
            document.documentElement.dir = dir!;
            e.setAttribute("style", `position:fixed;${place}`);
            e.querySelector("button")!.click();
            await new Promise(requestAnimationFrame);
            await new Promise(requestAnimationFrame);
            const menu = e.querySelector<HTMLElement>(".fp-menu")!;
            const { width, height } = menu.getBoundingClientRect();
            for (const a of menu.getAnimations({ subtree: true })) a.cancel();
            const sides = () => {
              // The sides of an inset, in pixels, as the browser would draw them.
              return ["top", "right", "bottom", "left"].map((side) => {
                const probe = document.createElement("i");
                probe.style.cssText = `position:absolute;width:0;margin-left:var(--_sheet-${side});height:0`;
                const room = document.createElement("div");
                room.style.cssText = `position:absolute;width:${side === "top" || side === "bottom" ? height : width}px`;
                room.append(probe);
                menu.append(room);
                const px = parseFloat(getComputedStyle(probe).marginLeft);
                room.remove();
                return px > 1 ? side : "";
              });
            };
            menu.style.cssText = "transition:none;--_sheet-line:0.5;--_sheet-open:0";
            const line = sides().filter(Boolean);
            menu.style.cssText = "transition:none;--_sheet-line:1;--_sheet-open:0.5";
            const sheet = sides().filter(Boolean);
            menu.style.cssText = "";
            menu.hidePopover();
            return { line, sheet };
          },
          [place, dir] as const,
        );
      expect(await cut("top:2rem;left:2rem", "ltr")).toEqual({
        line: ["right", "bottom"],
        sheet: ["bottom"],
      });
      expect(await cut("bottom:2rem;left:2rem", "ltr")).toEqual({
        line: ["top", "right"],
        sheet: ["top"],
      });
      expect(await cut("bottom:2rem;right:2rem", "ltr")).toEqual({
        line: ["top", "left"],
        sheet: ["top"],
      });
      expect(await cut("top:2rem;right:2rem", "rtl")).toEqual({
        line: ["bottom", "left"],
        sheet: ["bottom"],
      });
    });

    test("a dialog rolls up where it stood and as it was, also on a scrolled page", async () => {
      const page = await ready(
        `<div style="height:200vh"></div>${await example("dialog", "A question")}<div style="height:200vh"></div>`,
      );
      const button = page.getByRole("button", { name: "Delete 3 recordings" });
      await button.scrollIntoViewIfNeeded();
      expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
      expect(await under(button, "dialog")).toEqual(
        expect.arrayContaining(["::backdrop opacity", "--_sheet-line", "--_sheet-open"]),
      );
      await settle(page);
      const [before, after, display] = await page.locator("dialog").evaluate((dialog) => {
        const places = () =>
          [dialog, ...dialog.querySelectorAll("*")].map((e) => {
            const { x, y, width, height } = e.getBoundingClientRect();
            return [x, y, width, height].join();
          });
        const before = places();
        (dialog as HTMLDialogElement).close();
        return [before, places(), getComputedStyle(dialog).display];
      });
      expect(after).toEqual(before);
      expect(display).toBe("flex");
      await page.locator("dialog").waitFor({ state: "hidden" });
    });

    test("pictures slide through the frame, from the side they are on", async () => {
      const page = await ready(await example("gallery", "Pictures of one part"));
      /** The pictures that can be seen halfway: -1 for one that is left of the frame by then, and 1 for right. */
      const halfway = (name: string) =>
        page.locator(".fp-gallery").evaluate((root, name) => {
          root.querySelector<HTMLElement>(`input[value="${name}"]`)!.click();
          const frames = [...root.querySelectorAll(".fp-gallery-picture")];
          for (const a of frames.flatMap((e) => e.getAnimations())) {
            a.pause();
            a.currentTime = 90;
          }
          const seen = frames.flatMap((frame) => {
            const img = frame.querySelector("img")!;
            if (!img.checkVisibility()) return [];
            const way = img.getBoundingClientRect().left - frame.getBoundingClientRect().left;
            return [`${img.alt.slice(0, 12)} ${Math.sign(way)}`];
          });
          for (const a of frames.flatMap((e) => e.getAnimations())) a.finish();
          return seen;
        }, name);
      expect(await halfway("Side")).toEqual(["A yellow bar -1", "The bar from 1"]);
      expect(await halfway("With bags")).toEqual(["The bar from -1", "The bar with 1"]);
      // Back over the one between them, which doesn't show.
      expect(await halfway("Front")).toEqual(["A yellow bar -1", "The bar with 1"]);
      expect(await shown(page)).toEqual(["A yellow bar with 3 slots."]);
      // The ones that wait lie on top of it, and must not take the click.
      await page.locator(".fp-gallery-picture > img:visible").click();
      await enlarged(page);
      const large = page.locator("[data-fp-gallery-large] > img");
      await page.keyboard.press("ArrowRight");
      expect(await large.count()).toBe(2);
      await expect.poll(() => large.count()).toBe(1);
      expect(await large.getAttribute("alt")).toBe("The bar from its end, with 2 hooks behind it.");
    });

    test("details unfold to their height, and cut nothing off after that", async () => {
      const page = await ready(await example("details", "Questions and answers"));
      // Chromium doesn't list these among the animations, so this looks at each frame.
      const seen = await page
        .locator("details:not([open])")
        .first()
        .evaluate(async (details) => {
          const heights = [details.getBoundingClientRect().height];
          const clips: string[] = [];
          details.querySelector("summary")!.click();
          const start = performance.now();
          while (performance.now() - start < 400) {
            await new Promise(requestAnimationFrame);
            heights.push(details.getBoundingClientRect().height);
            clips.push(getComputedStyle(details, "::details-content").overflowY);
          }
          return { heights, clips };
        });
      const [closed, end] = [seen.heights[0]!, seen.heights.at(-1)!];
      expect(end).toBeGreaterThan(closed);
      expect(seen.heights).toEqual(seen.heights.toSorted((a, b) => a - b));
      expect(seen.heights.some((h) => h > closed && h < end)).toBe(true);
      expect(seen.heights.map((h, i) => h < end && seen.clips[i - 1] === "visible")).not.toContain(
        true,
      );
      expect(seen.clips.at(-1)).toBe("visible");
    });

    test("a check mark is drawn, and is gone at once", async () => {
      const page = await ready(
        `<label class="fp-checkbox"><input type="checkbox">One</label><label class="fp-radio"><input type="radio">Two</label>`,
      );
      const [checkbox, radio] = [page.getByRole("checkbox"), page.getByRole("radio")];
      expect(await under(checkbox, ".fp-checkbox")).toContain("::before clip-path");
      await settle(page);
      expect(await under(checkbox, ".fp-checkbox")).not.toContain("::before clip-path");
      expect(await under(radio, ".fp-radio")).toContain("::before scale");
    });

    test("nothing moves for people who ask for less motion", async () => {
      const page = await ready(
        `${await example("menu", "Actions for one thing")}${await example("details", "On its own")}
${await example("dialog", "A question")}${await example("gallery", "Pictures of one part")}`,
      );
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.evaluate(() => {
        Object.assign(window, { ran: [] });
        for (const type of ["transitionrun", "animationstart"])
          document.addEventListener(type, (e) =>
            (window as unknown as { ran: string[] }).ran.push(e.type),
          );
        const start = document.startViewTransition.bind(document);
        document.startViewTransition = (...how) => {
          (window as unknown as { ran: string[] }).ran.push("view");
          return start(...how);
        };
      });
      await page.getByRole("button", { name: "Actions" }).click();
      await page.keyboard.press("Escape");
      expect(await page.locator(".fp-menu").isVisible()).toBe(false);
      await page.locator("summary").first().click();
      await page.getByRole("radio", { name: "Side" }).click();
      await page.getByRole("link", { name: "Expand" }).click();
      await page.keyboard.press("Escape");
      await expect.poll(() => page.locator("[data-fp-gallery-view]").count()).toBe(0);
      expect(await page.evaluate(() => (window as unknown as { ran: string[] }).ran)).toEqual([]);
    });

    test("the picture of a gallery goes to the large view, and leaves no name behind", async () => {
      const page = await ready(await example("gallery", "Pictures of one part"));
      await page.evaluate(() => {
        const start = document.startViewTransition.bind(document);
        document.startViewTransition = (...how) => {
          const change = start(...how);
          // After the script has set it off, which also waits for this.
          void change.ready.then(() =>
            setTimeout(() => {
              const groups = document
                .getAnimations()
                .flatMap(({ effect }) =>
                  effect instanceof KeyframeEffect ? [effect.pseudoElement] : [],
                );
              Object.assign(window, { groups });
            }),
          );
          return change;
        };
      });
      await page.getByRole("link", { name: "Expand" }).click();
      await expect
        .poll(() => page.evaluate(() => (window as unknown as { groups: string[] }).groups))
        .toContain("::view-transition-group(fp-gallery-picture)");
      await page.locator("[data-fp-gallery-view]:modal").waitFor();
      // Out of sight on the page only while the large one is on its way.
      await expect.poll(() => shown(page)).toEqual(["A yellow bar with 3 slots."]);
      const named = () => page.locator('[style*="view-transition-name"]').count();
      await expect.poll(named).toBe(0);
      // Nothing is left on the picture of the page, or React would find it when it takes over.
      expect(
        await page
          .locator(".fp-gallery-picture img")
          .evaluateAll((all) => all.filter((img) => img.hasAttribute("style")).length),
      ).toBe(0);
      expect(
        await page.evaluate(() => document.activeElement?.getAttribute("data-fp-gallery-step")),
      ).toBe("1");
      await page.keyboard.press("Escape");
      await expect.poll(() => page.locator("[data-fp-gallery-view]").count()).toBe(0);
    });
  });

  describe("the mark of the current item", () => {
    /** The marks that have left since the last time: the item, and where the mark starts from it. */
    const moving = (page: Page) =>
      page.evaluate(() =>
        (window as unknown as { left: Animation[] }).left.splice(0).flatMap(({ effect }) => {
          if (!(effect instanceof KeyframeEffect) || effect.pseudoElement !== "::after") return [];
          const [from] = effect.getKeyframes();
          const start = parseFloat(String(from!.left ?? from!.top));
          return [{ item: effect.target!.textContent!.trim(), start }];
        }),
      );
    /** A page past its first colors, which are drawn without a fade. Whatever moves in it stops halfway in time. */
    const settled = async (html: string) => {
      const page = await open(html);
      await page.waitForTimeout(350);
      await page.evaluate(() => {
        const left: Animation[] = [];
        const { animate } = Element.prototype;
        Element.prototype.animate = function (...how) {
          const animation = animate.apply(this, how);
          animation.pause();
          animation.currentTime = 120;
          left.push(animation);
          return animation;
        };
        Object.assign(window, { left });
      });
      return page;
    };
    const finish = (page: Page) =>
      page.evaluate(() => {
        for (const a of (window as unknown as { left: Animation[] }).left.splice(0)) a.finish();
        for (const a of document.getAnimations()) a.finish();
      });
    const nav = `<nav class="fp-nav" aria-label="Pages"><ul role="list">
${["One", "Two", "Three"].map((t, i) => `<li><a class="fp-nav-link" href="#x"${i ? "" : ' aria-current="page"'}>${t}</a></li>`).join("")}
</ul></nav>`;
    const go = (page: Page, to: number) =>
      page.evaluate((to) => {
        document.querySelectorAll(".fp-nav-link").forEach((a, i) => {
          if (i === to) a.setAttribute("aria-current", "page");
          else a.removeAttribute("aria-current");
        });
      }, to);

    test("comes from the last one, in all that have one", async () => {
      const page = await settled(
        (await example("tabs", "Parts of one thing")) +
          (await example("segmented", "Above what it changes")) +
          nav,
      );
      expect(await moving(page)).toEqual([]);
      await page.getByRole("tab", { name: "Files" }).click();
      const [tab] = await moving(page);
      expect(tab!.item).toBe("Files");
      expect(tab!.start).toBeLessThan(0);
      await finish(page);
      // The other way, and over the choices between them.
      await page.getByText("Done", { exact: true }).click();
      await finish(page);
      await page.getByText("All", { exact: true }).click();
      const [choice] = await moving(page);
      expect(choice!.item).toBe("All");
      expect(choice!.start).toBeGreaterThan(100);
      const over = page.locator(".fp-segmented-item").first();
      expect(await over.evaluate((e) => getComputedStyle(e).zIndex)).toBe("3");
      await finish(page);
      expect(await over.evaluate((e) => getComputedStyle(e).zIndex)).toBe("auto");
      await go(page, 2);
      const [link] = await moving(page);
      expect(link).toEqual({ item: "Three", start: -64 });
    });

    test("goes down the contents as the page scrolls", async () => {
      const ids = ["one", "two", "three"];
      const page = await settled(
        `<nav class="fp-contents" aria-label="On this page" data-fp-contents style="position:fixed"><ul role="list">
${ids.map((id) => `<li><a class="fp-contents-link" href="#${id}">${id}</a></li>`).join("")}
</ul></nav><main style="margin-left:20rem">${ids.map((id) => `<h2 id="${id}">${id}</h2><div style="height:80vh"></div>`).join("")}</main>`,
      );
      await page.evaluate(() => scrollTo(0, 650));
      await page.waitForFunction(() => (window as unknown as { left: unknown[] }).left.length);
      expect(await moving(page)).toEqual([{ item: "two", start: -32 }]);
    });

    test("goes on from where it is when another one is chosen on the way", async () => {
      const page = await settled(nav);
      await go(page, 2);
      await moving(page);
      const at = () =>
        page
          .locator(".fp-nav-link[aria-current]")
          .evaluate(
            (e) => e.getBoundingClientRect().top + parseFloat(getComputedStyle(e, "::after").top),
          );
      const before = await at();
      await go(page, 0);
      const [{ start } = { start: 0 }] = await moving(page);
      const [first] = await boxes(page, ".fp-nav-link");
      expect(first!.top + start).toBeCloseTo(before, 0);
      expect(start).toBeGreaterThan(0);
      expect(start).toBeLessThan(64);
    });

    test("is at its new place at once where a move would say nothing", async () => {
      const page = await settled(await example("segmented", "Above what it changes"));
      // The page chose this one itself, and the mark was drawn there.
      await page.evaluate(() => {
        document.querySelector<HTMLInputElement>('input[value="all"]')!.checked = true;
      });
      await page.getByText("In progress").click();
      const [{ start } = { start: 0 }] = await moving(page);
      const [all, , running] = await boxes(page, ".fp-segmented-item");
      expect(start).toBeCloseTo(all!.left - running!.left, 0);
      await finish(page);
      // On another line.
      await page.addStyleTag({ content: ".fp-segmented { width: 13rem }" });
      await page.getByText("All", { exact: true }).click();
      expect(await moving(page)).toEqual([]);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addStyleTag({ content: ".fp-segmented { width: auto }" });
      await page.getByText("Done", { exact: true }).click();
      expect(await moving(page)).toEqual([]);
    });
  });
});
