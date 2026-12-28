/**
 * Uses the shared scripts the way a reader does, with a keyboard and a mouse in a real browser. It draws the
 * examples from `dist`, so build first. Without a browser these are skipped.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Browser, Page } from "playwright-core";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { CHROMIUM } from "../scripts/chromium.ts";
import type { Example } from "../src/contract.ts";
import { enlarged, launch, openPage, settle, SITE } from "./browser.ts";

const lists = import.meta.glob<{ default: Example[] }>("../src/components/*/*.examples.tsx");

const example = async (component: string, name: string): Promise<string> => {
  const all = await lists[`../src/components/${component}/${component}.examples.tsx`]?.();
  const found = all?.default.find((e) => e.name === name);
  if (!found) throw new Error(`${component} has no example named ${name}`);
  return found.html;
};

let browser: Browser;

const open = (body: string, options?: Parameters<typeof openPage>[2]): Promise<Page> =>
  openPage(browser, body, options);

describe.skipIf(!CHROMIUM)("in a browser", () => {
  beforeAll(async () => {
    browser = await launch();
  });
  afterAll(() => browser?.close());

  test("the scripts run once when they are on the page twice", async () => {
    const page = await open(await example("copy", "Icon alone"), {
      head: `<script type="module" src="/again/scripts/auto.js"></script>`,
    });
    await page.waitForLoadState("networkidle");
    expect(await page.getByRole("status").count()).toBe(1);
    const say = 'import("/again/scripts/index.js").then((all) => all.say("Saved"))';
    await page.evaluate(say);
    await expect.poll(() => page.getByRole("status").innerText()).toBe("Saved");
  });

  test("a page can say something when no component on it does", async () => {
    const page = await open("");
    await page.evaluate(`document.querySelector("[role=status]").remove()`);
    await page.evaluate('import("/again/scripts/say.js").then(({ say }) => say("Saved"))');
    await expect.poll(() => page.getByRole("status").innerText()).toBe("Saved");
  });

  describe("filter", () => {
    const shown = (page: Page) => page.locator("#parts > li:visible .fp-list-name").allInnerTexts();

    test("finds every word in any order, and says how many", async () => {
      const page = await open(await example("filter", "Above a list"));
      await page.getByRole("searchbox").fill("pegboard BAG");
      expect(await shown(page)).toEqual(["Bag comb"]);
      expect(await page.locator("[data-fp-filter-count]").innerText()).toBe("1 of 4");
      await expect.poll(() => page.getByRole("status").innerText()).toBe("1 of 4");
    });

    test("does not search the script that a component brought into a row", async () => {
      const html = await example("filter", "Above a list");
      const row = '<li class="fp-list-row">';
      const page = await open(html.replace(row, `${row}<script>/* clipboard */</script>`));
      expect(await page.locator("#parts > li script").count()).toBe(1);
      await page.getByRole("searchbox").fill("clipboard");
      expect(await shown(page)).toEqual([]);
    });

    test("does not search what a row opens over the page", async () => {
      const row = (name: string, panel: string) =>
        `<li class="fp-list-row"><span class="fp-list-name">${name}</span>${panel}</li>`;
      const menu = await example("menu", "Actions for one thing");
      const rows = [
        row("Bag comb", menu),
        // The words of a panel are also in the name, and one can have another in it.
        row("Book shelf", `<div popover>ok<img alt="Oak"><dialog>shelf</dialog></div>`),
      ].join("");
      const list = `<ul role="list" class="fp-list" id="parts">${rows}</ul>`;
      const field = `<input type="search" aria-label="Search" data-fp-filter="parts">`;
      const found = async (page: Page, search: string) => {
        await page.getByRole("searchbox").fill(search);
        return shown(page);
      };
      const page = await open(field + list);
      for (const word of ["rename", "delete", "oak"]) expect(await found(page, word)).toEqual([]);
      expect(await found(page, "actions")).toEqual(["Bag comb"]);
      for (const word of ["book", "shelf"]) expect(await found(page, word)).toEqual(["Book shelf"]);
      // A list that stands in one itself is searched as any other.
      const inside = await open(`<dialog open>${field}${list}</dialog>`);
      expect(await found(inside, "delete")).toEqual([]);
      expect(await found(inside, "comb")).toEqual(["Bag comb"]);
    });

    test("repeats a search without a match, and offers a way out", async () => {
      const page = await open(await example("filter", "Above a list"));
      await page.getByRole("searchbox").fill("fjrod");
      expect(await page.locator("[data-fp-filter-none]").innerText()).toContain("match “fjrod”.");
      await page.getByRole("button", { name: "Clear the search" }).click();
      expect((await shown(page)).length).toBe(4);
      expect(await page.locator("[data-fp-filter-none]").isVisible()).toBe(false);
      expect(await page.getByRole("searchbox").evaluate((e) => e === document.activeElement)).toBe(
        true,
      );
    });

    test("is reached with /, cleared with Escape, and keeps the search in the address", async () => {
      const html = await example("filter", "Groups, a key and the address");
      const page = await open(html, { path: "/?q=spell" });
      const field = page.getByRole("searchbox");
      expect(await field.inputValue()).toBe("spell");
      await page.keyboard.press("/");
      expect(await field.evaluate((e) => e === document.activeElement)).toBe(true);
      expect(await field.inputValue()).toBe("spell");
      await page.keyboard.press("Escape");
      expect(await field.inputValue()).toBe("");
      await expect.poll(() => page.url()).toBe(`${SITE}/`);
    });

    test("counts only what a choice beside it leaves", async () => {
      const page = await open(
        `<label><input type="checkbox" id="only">Only the comb</label>${await example("filter", "Above a list")}`,
        {
          head: "<style>body:has(#only:checked) #parts > li:not(:first-child) { display: none }</style>",
        },
      );
      await page.getByRole("searchbox").fill("a");
      await page.locator("#only").check();
      expect(await page.locator("[data-fp-filter-count]").innerText()).toBe("1 of 1");
    });

    test("says the whole count when the search is cleared", async () => {
      const page = await open(await example("filter", "Above a list"));
      await page.getByRole("searchbox").fill("pegboard");
      await expect.poll(() => page.getByRole("status").innerText()).toBe("1 of 4");
      await page.keyboard.press("Escape");
      await expect.poll(() => page.getByRole("status").innerText()).toBe("4 of 4");
      expect(await page.locator("[data-fp-filter-count]").innerText()).toBe("");
    });

    test("shows everything when an empty field is drawn over a used one", async () => {
      const page = await open(await example("filter", "Above a list"));
      await page.getByRole("searchbox").fill("pegboard");
      expect((await shown(page)).length).toBe(1);
      await page.getByRole("searchbox").evaluate((field) => {
        // A clone would keep what was typed.
        const html = field.outerHTML;
        field.outerHTML = html;
      });
      await expect.poll(async () => (await shown(page)).length).toBe(4);
    });
  });

  describe("tabs", () => {
    test("open with the arrow keys, and are one stop for the Tab key", async () => {
      const page = await open(await example("tabs", "Parts of one thing"));
      const chosen = () => page.getByRole("tab", { selected: true }).innerText();
      expect(await chosen()).toBe("About");
      await page.keyboard.press("Tab");
      await page.keyboard.press("ArrowRight");
      expect(await chosen()).toBe("Files");
      expect(await page.getByRole("tabpanel").getAttribute("id")).toBe("files");
      await page.keyboard.press("End");
      expect(await chosen()).toBe("Print settings");
      await page.keyboard.press("ArrowRight");
      expect(await chosen()).toBe("About");
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => document.activeElement?.id)).toBe("about");
    });

    test("start at the one the address names", async () => {
      const html = await example("tabs", "Parts of one thing");
      const page = await open(html, { path: "/#files" });
      const chosen = () => page.getByRole("tab", { selected: true }).innerText();
      expect(await chosen()).toBe("Files");
      await page.reload();
      expect(await chosen()).toBe("Files");
      await page.getByRole("tab", { name: "About" }).click();
      expect(page.url()).toBe(`${SITE}/#about`);
    });
  });

  test("copy with nothing to copy leaves the clipboard alone", async () => {
    const page = await open(`<button type="button" data-fp-copy="">Copy</button>`);
    await page.evaluate(() => navigator.clipboard.writeText("before"));
    await page.getByRole("button").click();
    await expect.poll(() => page.getByRole("status").innerText()).toContain("Could not copy");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("before");
  });

  test("copy takes nothing from another part of the page", async () => {
    const page = await open(
      `<main><section><button data-fp-copy="">Copy</button></section>
<article><code data-fp-copy-source>npm i x</code></article></main>`,
    );
    await page.evaluate(() => navigator.clipboard.writeText("before"));
    await page.getByRole("button").click();
    await expect.poll(() => page.getByRole("status").innerText()).toMatch(/^Could not copy/);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("before");
  });

  test("copy puts the text on the clipboard, says so, and goes back", async () => {
    const page = await open(await example("command", "One command"));
    const button = page.getByRole("button");
    const before = await button.boundingBox();
    await button.click();
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(await page.locator("[data-fp-copy-source]").innerText());
    expect(await button.locator(".fp-copy-done").isVisible()).toBe(true);
    expect(await button.boundingBox()).toEqual(before);
    await expect.poll(() => page.getByRole("status").innerText()).toBe("Copied");
    await expect
      .poll(() => button.locator(".fp-copy-done").isVisible(), { timeout: 3000 })
      .toBe(false);
  });

  test("the theme picker sets the theme, keeps it, and is right when it's drawn later", async () => {
    const html = await example("theme", "System, light or dark");
    const page = await open(`<div id="here">${html}</div>`);
    const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
    await page.getByRole("radio", { name: "Dark" }).check();
    expect(await theme()).toBe("dark");
    await page.reload();
    expect(await theme()).toBe("dark");
    await page.evaluate(() => {
      const here = document.querySelector("#here") as HTMLElement;
      const again = here.innerHTML;
      here.replaceChildren();
      here.innerHTML = again;
    });
    await expect.poll(() => page.getByRole("radio", { name: "Dark" }).isChecked()).toBe(true);
    await page.getByRole("radio", { name: "System" }).check();
    expect(await theme()).toBeUndefined();
  });

  test("a theme the site has set stays, whatever is stored", async () => {
    const page = await open("<p>No picker here</p>");
    await page.evaluate(() => localStorage.setItem("fp-theme", "light"));
    await page.route(`${SITE}/dark`, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: `<!doctype html><html data-theme="dark"><title>Dark</title><body><script type="module" src="/scripts/auto.js"></script>`,
      }),
    );
    await page.goto(`${SITE}/dark`);
    await page.evaluate(() => document.body.append("later"));
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe("dark");
  });

  describe("filter, when the page changes", () => {
    const ROWS = ["Bag comb", "Cable clip", "Hair comb"].map((r) => `<li>${r}</li>`).join("");
    const LIST = `<ul id="parts">${ROWS}</ul>`;
    const FIELD = `<input type="search" data-fp-filter="parts" aria-label="Search" value="comb">`;
    const shown = (page: Page) => page.locator("#parts li:visible").allInnerTexts();

    test("follows a list that comes later, or is drawn again", async () => {
      const page = await open(`${FIELD}<main></main>`);
      const draw = () =>
        page.locator("main").evaluate((main, html) => void (main.innerHTML = html), LIST);
      await draw();
      await expect.poll(() => shown(page)).toEqual(["Bag comb", "Hair comb"]);
      await draw();
      await expect.poll(() => shown(page)).toEqual(["Bag comb", "Hair comb"]);
    });

    test("gives the list back when its field is gone, or the form is reset", async () => {
      const page = await open(
        `<form><input type="search" data-fp-filter="parts" aria-label="Search"><button type="reset">Undo</button></form>${LIST}`,
      );
      await page.getByRole("searchbox").fill("clip");
      expect(await shown(page)).toEqual(["Cable clip"]);
      await page.getByRole("button").click();
      await expect.poll(async () => (await shown(page)).length).toBe(3);
      await page.getByRole("searchbox").fill("clip");
      await page.locator("form").evaluate((form) => form.remove());
      await expect.poll(async () => (await shown(page)).length).toBe(3);
    });

    test("takes its message away with it", async () => {
      const page = await open(await example("filter", "In the head of a section"));
      await page.getByRole("searchbox").fill("nothing like this");
      expect(await page.locator("[data-fp-filter-none]").isVisible()).toBe(true);
      await page.locator(".fp-filter").evaluate((filter) => filter.remove());
      await expect.poll(() => page.locator("[data-fp-filter-none]").count()).toBe(0);
    });

    test("shows a group again that a choice emptied, and leaves one that the page hides", async () => {
      const page = await open(
        `<label><input type="checkbox" id="only">Clips only</label>${FIELD.replace("comb", "")}
<div id="parts"><section><h2>Combs</h2><p data-fp-filter-item>Bag comb</p></section>
<section><h2>Clips</h2><p data-fp-filter-item>Cable clip</p></section>
<section hidden><h2>Drafts</h2><p data-fp-filter-item>Lamp comb</p></section></div>`,
        { head: "<style>body:has(#only:checked) section:first-child p { display: none }</style>" },
      );
      const heads = () => page.locator("h2:visible").allInnerTexts();
      await page.locator("#only").check();
      await page.getByRole("searchbox").fill("c");
      expect(await heads()).toEqual(["Clips"]);
      await page.locator("#only").uncheck();
      await page.getByRole("searchbox").fill("");
      expect(await heads()).toEqual(["Combs", "Clips"]);
    });
  });

  test("a slider keeps the value after it up to date, also after a reset", async () => {
    const page = await open(
      `<form>${await example("slider", "With its value")}<button type="reset">Undo</button></form>`,
    );
    const slider = page.getByRole("slider", { name: "Layer height" });
    await slider.focus();
    await page.keyboard.press("ArrowRight");
    expect(await page.locator("output[for=height]").innerText()).toBe("0.25 mm");
    expect(await slider.getAttribute("aria-valuetext")).toBe("0.25 mm");
    await page.getByRole("button").click();
    await expect.poll(() => page.locator("output[for=height]").innerText()).toBe("0.20 mm");
  });

  test("a dialog opens, closes with Escape, and gives the focus back", async () => {
    const page = await open(await example("dialog", "A question"));
    const opener = page.getByRole("button", { name: "Delete 3 recordings" });
    await opener.focus();
    await page.keyboard.press("Enter");
    expect(await page.getByRole("dialog").isVisible()).toBe(true);
    await page.keyboard.press("Escape");
    expect(await opener.evaluate((e) => e === document.activeElement)).toBe(true);
    await page.getByRole("dialog").waitFor({ state: "hidden" });
    // A button with `command="close"` and no `commandfor` closes the nearest dialog.
    await opener.click();
    await page.getByRole("button", { name: "Keep them" }).click();
    await page.getByRole("dialog").waitFor({ state: "hidden" });
  });

  test("a dialog stays open for a tab and for a picture in it, and closes for a link", async () => {
    const page = await open(`<button type="button" command="show-modal" commandfor="d">Open</button>
<dialog id="d" class="fp-dialog"><a href="#away">Away</a>
${await example("tabs", "Parts of one thing")}
${await example("gallery", "Pictures of one part")}</dialog><p id="away">Here</p>`);
    const dialogs = () => page.locator("dialog:modal").count();
    await page.getByRole("button", { name: "Open" }).click();
    await page.getByRole("tab").last().click();
    expect(await page.getByRole("tab").last().getAttribute("aria-selected")).toBe("true");
    expect(await dialogs()).toBe(1);
    await page.locator("[data-fp-gallery-expand]:visible").click();
    expect(await dialogs()).toBe(2);
    await page.keyboard.press("Escape");
    expect(await dialogs()).toBe(1);
    await page.getByRole("link", { name: "Away" }).click();
    expect(await dialogs()).toBe(0);
  });

  test("a dialog that the page's state holds stays open for a link, and one for an app leaves both", async () => {
    const page = await open(`<button type="button" command="show-modal" commandfor="d">Open</button>
<dialog id="d" class="fp-dialog" data-fp-held><a href="#away">Away</a></dialog>
<button type="button" command="show-modal" commandfor="e">Write</button>
<dialog id="e" class="fp-dialog"><a href="mailto:a@example.com">Mail</a></dialog><p id="away">Here</p>`);
    await page.evaluate(() =>
      document.addEventListener("click", (event) => {
        if ((event.target as Element).matches("[href^=mailto]")) event.preventDefault();
      }),
    );
    const dialogs = () => page.locator("dialog:modal").count();
    await page.getByRole("button", { name: "Open" }).click();
    await page.getByRole("link", { name: "Away" }).click();
    expect(await dialogs()).toBe(1);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Write" }).click();
    await page.getByRole("link", { name: "Mail" }).click();
    expect(await dialogs()).toBe(1);
  });

  test("what is said right after a dialog closes stays there to be read", async () => {
    const page = await open(`<dialog id="d" class="fp-dialog"></dialog>`);
    await page.evaluate(`import("/scripts/say.js").then(async ({ say }) => {
      const dialog = document.querySelector("dialog");
      dialog.showModal();
      say("Copied");
      await new Promise((done) => setTimeout(done, 50));
      dialog.close();
      say("Saved");
    })`);
    await page.waitForTimeout(100);
    expect(await page.locator("body > [role=status]").innerText()).toBe("Saved");
  });

  test("a dialog that a menu opened gives the focus to the menu's button", async () => {
    const page = await open(`<button type="button" popovertarget="m">Actions</button>
<div class="fp-menu" id="m" popover="auto"><button type="button" class="fp-menu-item">Hide</button>
<button type="button" class="fp-menu-item" command="show-modal" commandfor="d">Delete</button></div>
<dialog id="d"><button type="button" command="close" commandfor="d">Keep it</button></dialog>`);
    await page.getByRole("button", { name: "Actions" }).focus();
    await page.keyboard.press("Enter");
    await page.getByRole("button", { name: "Delete" }).focus();
    await page.keyboard.press("Enter");
    expect(await page.getByRole("dialog").isVisible()).toBe(true);
    await page.keyboard.press("Escape");
    await expect
      .poll(() => page.evaluate(() => document.activeElement?.textContent))
      .toBe("Actions");
  });

  test("a menu closes when Tab leaves it, and the focus goes on", async () => {
    const page = await open(
      `<button popovertarget="menu">Actions</button>
<div class="fp-menu" id="menu" popover><button popovertarget="menu">Archive</button></div>
<button>Next</button>`,
    );
    const menu = page.locator("#menu");
    await page.getByRole("button", { name: "Actions" }).focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    expect(await menu.isVisible()).toBe(true);
    await page.keyboard.press("Tab");
    await menu.waitFor({ state: "hidden" });
    expect(await page.evaluate(() => document.activeElement?.textContent)).toBe("Next");
  });

  test("a click on nothing closes a menu or a popover, and the focus goes back to its button", async () => {
    const page = await open(`${await example("menu", "Actions for one thing")}
${await example("popover", "Something to copy")}<button>Next</button><p style="margin-top:30rem">Words</p>`);
    const focus = () => page.evaluate(() => document.activeElement?.textContent?.trim());
    for (const [name, words] of [
      ["Actions", "Actions"],
      ["Install Ember", "Install"],
    ] as const) {
      const opener = page.getByRole("button", { name, exact: true });
      await opener.click();
      await page.keyboard.press("Tab");
      expect(await focus()).not.toBe(words);
      await page.getByText("Words").click();
      expect(await page.locator(":popover-open").count()).toBe(0);
      await expect.poll(focus).toBe(words);
      // What was clicked keeps the focus.
      await opener.click();
      await page.getByRole("button", { name: "Next" }).click();
      expect(await page.locator(":popover-open").count()).toBe(0);
      expect(await focus()).toBe("Next");
    }
  });

  describe("popover", () => {
    test("opens without script, is not there while it is closed, and closes with Escape", async () => {
      const page = await open(await example("popover", "Something to copy"), {
        script: "/none.js",
        files: { "/none.js": "" },
      });
      const popover = page.locator(".fp-popover");
      const opener = page.getByRole("button", { name: "Install" });
      await popover.waitFor({ state: "hidden" });
      await opener.focus();
      await page.keyboard.press("Enter");
      expect(await popover.isVisible()).toBe(true);
      expect(await page.getByRole("group", { name: "Install Ember" }).count()).toBe(1);
      await page.keyboard.press("Tab");
      await page.keyboard.press("Escape");
      await popover.waitFor({ state: "hidden" });
      expect(await opener.evaluate((e) => e === document.activeElement)).toBe(true);
    });

    test("stays open when something in it is copied, and closes when Tab leaves it", async () => {
      const page = await open(
        `${await example("popover", "Something to copy")}<button>Next</button>`,
      );
      const popover = page.locator(".fp-popover");
      await page.getByRole("button", { name: "Install" }).focus();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      await popover.getByText("Copied").waitFor();
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
        "nix profile add nixpkgs#ember",
      );
      expect(await popover.isVisible()).toBe(true);
      await page.keyboard.press("Tab");
      await popover.waitFor({ state: "hidden" });
      expect(await page.evaluate(() => document.activeElement?.textContent)).toBe("Next");
    });

    test("stays in the window wherever its button is, also when it is taller than the room", async () => {
      const at = ["top:0;left:0", "top:0;right:0", "bottom:0;left:0", "bottom:0;right:0"];
      // The last two are half out of the window, as in a table that scrolls sideways.
      const out = ["top:20%;left:-3rem", "top:20%;right:-3rem"];
      const places = [...at, "top:45%;left:45%", ...out].flatMap((place, i) =>
        ["A few words. ", "A few words. ".repeat(160)].map(
          (
            words,
            j,
          ) => `<button popovertarget="p${i}${j}" style="position:fixed;margin:1rem;${place}">Open</button>
<div class="fp-popover" id="p${i}${j}" popover="auto" role="group" aria-label="Words" style="--fp-popover-width:34rem"><p>${words}</p></div>`,
        ),
      );
      const page = await open(places.join(""));
      for (const dir of ["ltr", "rtl"])
        for (const width of [1440, 800, 390, 320]) {
          await page.setViewportSize({ width, height: 700 });
          const wrong = await page.evaluate((to) => {
            document.documentElement.dir = to;
            return [...document.querySelectorAll<HTMLElement>("[popovertarget]")].flatMap(
              (button) => {
                button.click();
                const popover = document.querySelector<HTMLElement>(":popover-open")!;
                const [box, by] = [popover, button].map((e) => e.getBoundingClientRect());
                popover.hidePopover();
                // Or all of them are on their way out together.
                for (const a of popover.getAnimations()) a.finish();
                if (!box || !by) return ["closed"];
                const { clientWidth, clientHeight } = document.documentElement;
                const inside =
                  box.left >= 0 &&
                  box.right <= clientWidth &&
                  box.top >= 4 &&
                  box.bottom <= clientHeight - 4;
                const beside = [box.top - by.bottom, by.top - box.bottom].some(
                  (gap) => gap >= 0 && gap <= 8,
                );
                return inside && beside ? [] : [`${popover.id} ${JSON.stringify(box)}`];
              },
            );
          }, dir);
          expect(wrong, `${dir} at ${width}`).toEqual([]);
        }
    });

    test("leaves no gap where a page hides the first or the last block", async () => {
      const page = await open(await example("popover", "Something to copy"), {
        head: "<style>[data-hide] { display: none }</style>",
      });
      await page.getByRole("button", { name: "Install" }).click();
      const space = (selector: string) =>
        page.locator(selector).evaluate((e) => {
          const [box, around] = [e, e.parentElement!].map((it) => it.getBoundingClientRect());
          return [box!.top - around!.top, around!.bottom - box!.bottom];
        });
      const [above] = await space(".fp-popover > .fp-command");
      const [, below] = await space(".fp-popover > p");
      const hide = (selector: string, hidden: boolean) =>
        page.locator(selector).evaluate((e, on) => e.toggleAttribute("data-hide", on), hidden);
      await hide(".fp-popover > .fp-command", true);
      expect(await space(".fp-popover > p")).toEqual([above, below]);
      await hide(".fp-popover > .fp-command", false);
      await hide(".fp-popover > p", true);
      expect(await space(".fp-popover > .fp-command")).toEqual([above, below]);
    });

    test.for(["page", "main", "table", "panel", "dialog", "dialog that scrolls"] as const)(
      "stays open for a click on its words, in a %s that takes the focus",
      async (place) => {
        const html = `<p>Beside it</p>${await example("popover", "Something to copy")}`;
        const places = {
          page: html,
          main: `<main tabindex="-1">${html}</main>`,
          table: `<div class="fp-table" role="group" tabindex="0" aria-label="Themes"><table><tr><td>${html}</td></tr></table></div>`,
          panel: `<div class="fp-panels-body" tabindex="0" role="region" aria-label="Themes">${html}</div>`,
          dialog: `<dialog class="fp-dialog" aria-label="Themes"><div class="fp-dialog-body">${html}</div></dialog>`,
          "dialog that scrolls": `<dialog class="fp-dialog" aria-label="Themes"><div class="fp-dialog-body" tabindex="0">${html}</div></dialog>`,
        };
        const page = await open(places[place]);
        await page.evaluate(() => document.querySelector("dialog")?.showModal());
        const popover = page.locator(".fp-popover");
        const opener = page.getByRole("button", { name: "Install" });
        await opener.click();
        await popover.locator("p").click();
        expect(await popover.isVisible(), place).toBe(true);
        await popover.locator(".fp-command-text").dblclick({ position: { x: 5, y: 8 } });
        expect(await page.evaluate(() => String(getSelection())), place).toContain("nix");
        expect(await popover.isVisible(), place).toBe(true);
        const closes = async () => {
          await expect.poll(() => popover.isVisible(), { message: place }).toBe(false);
          await expect
            .poll(() => opener.evaluate((e) => e === document.activeElement), { message: place })
            .toBe(true);
        };
        await page.keyboard.press("Escape");
        await closes();
        await opener.click();
        await page.getByText("Beside it").click({ position: { x: 5, y: 5 } });
        await closes();
      },
    );

    test("closes when Shift and Tab go back to the table it stands in, and the focus stays there", async () => {
      const page = await open(
        `<div class="fp-table" role="group" tabindex="0" aria-label="Themes"><table><tr><td>${await example("popover", "Something to copy")}</td></tr></table></div>`,
      );
      await page.getByRole("button", { name: "Install" }).focus();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Shift+Tab");
      await page.locator(".fp-popover").waitFor({ state: "hidden" });
      await page.waitForTimeout(100);
      expect(await page.evaluate(() => document.activeElement?.ariaLabel)).toBe("Themes");
    });

    test("knows which of 2 buttons opened it", async () => {
      const page = await open(`<button popovertarget="sizes">First</button>
<button popovertarget="sizes">Second</button>
<div class="fp-popover" id="sizes" popover="auto" role="group" aria-label="Sizes"><a href="#4k">4K</a></div>
<p style="margin-top:30rem">Words</p>`);
      const popover = page.locator(".fp-popover");
      const focus = () => page.evaluate(() => document.activeElement?.textContent);
      for (const hidden of [false, true]) {
        await page.getByText("First").evaluate((e, on) => e.toggleAttribute("hidden", on), hidden);
        await page.getByText("Second").click();
        await page.getByText("Words").click();
        await expect.poll(focus).toBe("Second");
        await page.keyboard.press("Enter");
        await page.keyboard.press("Tab");
        expect(await focus()).toBe("4K");
        await page.keyboard.press("Shift+Tab");
        expect(await focus()).toBe("Second");
        expect(await popover.isVisible()).toBe(true);
        await page.keyboard.press("Escape");
      }
    });

    test("reads the same and works the same in a row, a cell, an item and a tile that is a link", async () => {
      const html = (await example("popover", "Something to copy"))
        .replaceAll("ember-install", "ID")
        .replace(
          "</p>",
          `</p><ul role="list" class="fp-list"><li class="fp-list-row"><a class="fp-list-name" href="#big">4K</a>
<span class="fp-list-end">8 MB</span></li></ul>
<div class="fp-item"><a class="fp-item-name" href="#small">HD</a><p class="fp-item-text">For a phone.</p></div>`,
        );
      const places = [
        html,
        `<ul role="list" class="fp-list"><li class="fp-list-row"><a class="fp-list-name" href="#a">A</a><span class="fp-list-end">${html}</span></li></ul>`,
        `<div class="fp-table" role="group" tabindex="0" aria-label="Themes"><table><tbody><tr><td><a href="#a">A</a></td><td data-align="end">${html}</td></tr></tbody></table></div>`,
        `<div class="fp-item"><a class="fp-item-name" href="#a">A</a><div class="fp-item-actions">${html}</div></div>`,
        `<ul role="list" class="fp-grid"><li class="fp-grid-tile"><a class="fp-grid-name" href="#a">A</a><div class="fp-grid-meta">${html}</div></li></ul>`,
      ];
      const page = await open(places.map((place, i) => place.replaceAll("ID", `p${i}`)).join(""));
      const looks = [];
      for (const [i] of places.entries()) {
        await page.locator("[popovertarget]").nth(i).click();
        const popover = page.locator(":popover-open");
        await popover.locator("p").first().click();
        expect(new URL(page.url()).hash).toBe("");
        await settle(page);
        looks.push(
          await popover.evaluate((e) => {
            const p = getComputedStyle(e.querySelector("p")!);
            const targets = [".fp-list-row", ".fp-item"].map((name) => {
              const box = e.querySelector(name)!.getBoundingClientRect();
              return document.elementFromPoint(box.right - 2, box.top + 9)?.textContent;
            });
            return {
              font: p.font,
              align: p.textAlign,
              color: p.color,
              width: e.clientWidth,
              targets,
            };
          }),
        );
        await page.keyboard.press("Escape");
      }
      expect(looks[0]).toMatchObject({ width: 542, targets: ["4K", "HD"] });
      for (const look of looks) expect(look).toEqual(looks[0]);
    });
  });

  test("the scripts add nothing to the height of a page that fills the window", async () => {
    const page = await open('<div style="height:100dvh"></div>');
    await page.getByRole("status").waitFor({ state: "attached" });
    const more = await page.evaluate(
      () => document.documentElement.scrollHeight - document.documentElement.clientHeight,
    );
    expect(more).toBe(0);
  });

  test("one id that is not a proper address stops nothing else", async () => {
    const page =
      await open(`<div data-fp-tabs role="group" aria-label="Rows"><div class="fp-tabs-list"></div><section class="fp-tabs-panel" id="100%"><h3 class="fp-tabs-title">All</h3>All of it</section></div>
${await example("theme", "System, light or dark")}`);
    expect(await page.getByRole("tab").count()).toBe(1);
    await page.getByRole("radio", { name: "Dark" }).check();
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe("dark");
  });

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

  test("contents in a rail are only there beside the text or above it", async () => {
    const rail = `<aside class="fp-page-rail" aria-label="Facts"><nav class="fp-contents" aria-label="On this page"><ul role="list">
<li><a class="fp-contents-link" href="#main">Text</a></li></ul></nav></aside>`;
    const main = `<main class="fp-page-main" id="main"><p>Text</p></main>`;
    const shown = async (inside: string) => {
      const page = await open(`<div class="fp-page">${inside}</div>`);
      const seen: boolean[] = [];
      for (const width of [390, 1000, 1400]) {
        await page.setViewportSize({ width, height: 800 });
        seen.push(await page.getByRole("navigation").isVisible());
      }
      return seen;
    };
    expect(await shown(main + rail)).toEqual([false, false, true]);
    expect(await shown(rail + main)).toEqual([true, true, true]);
    expect(await shown(`<div class="fp-page-main">Pictures</div>${rail}${main}`)).toEqual([
      true,
      true,
      true,
    ]);
  });

  test("a nav that folds in a rail is open beside the text, and nothing else that folds is", async () => {
    const page = await open(await example("page", "A long nav that folds"));
    const line = page.locator("summary");
    const first = page.locator("a", { hasText: "Print your first part" });
    // A closed one gives what is in it a place, but no reader sees it.
    const seen = () =>
      first.evaluate((e) => {
        const { left, top } = e.getBoundingClientRect();
        const details = getComputedStyle(e.closest("details")!, "::details-content");
        return details.opacity === "1" && document.elementFromPoint(left + 2, top + 2) === e;
      });
    const shown = async (width: number) => {
      await page.setViewportSize({ width, height: 800 });
      await settle(page);
      return [await line.isVisible(), await seen()];
    };
    expect(await shown(390)).toEqual([true, false]);
    expect(await shown(1000)).toEqual([true, false]);
    expect(await shown(1400)).toEqual([false, true]);
    await page.keyboard.press("Tab");
    expect(await first.evaluate((e) => e === document.activeElement)).toBe(true);
    // One that the reader opened stays as it is on both sides of the step.
    await shown(390);
    await line.click();
    await expect.poll(() => shown(390)).toEqual([true, true]);
    expect(await shown(1400)).toEqual([false, true]);

    const nav = `<nav class="fp-nav" aria-label="Guides"></nav>`;
    for (const inside of ["<p>0.8</p>", `${nav}<p>0.8</p>`]) {
      const other =
        await open(`<div class="fp-page"><aside class="fp-page-rail" aria-label="Releases">
<details class="fp-details"><summary class="fp-details-summary">Older releases</summary>
<div class="fp-details-body">${inside}</div></details></aside><main class="fp-page-main" id="main"></main></div>`);
      await other.setViewportSize({ width: 1400, height: 800 });
      expect(await other.locator("summary").isVisible()).toBe(true);
      expect(await other.getByText("0.8").isVisible()).toBe(false);
    }
  });

  describe("panes", () => {
    const link = (name: string, current = "") =>
      `<li><a class="fp-nav-link" href="#nav-${name}"${current}><span class="fp-icon" data-icon="folder"></span>${name}</a></li>`;
    const row = (name: string, state: string, to: string, current = "") =>
      `<li class="fp-list-row"><a class="fp-list-name" href="#${to}"${current}>${name}</a><span class="fp-state"${state}</span><span class="fp-list-end">2 min</span></li>`;
    const fact = (label: string) => `<div><dt>${label}</dt><dd data-mono>worker-2</dd></div>`;
    const app = `<div class="fp-panels" data-variant="panes" data-layout="sidebar" data-fill style="--fp-panels-side:15rem">
<div class="fp-panels-panel" id="side"><header class="fp-panels-head"><h2 class="fp-panels-title">Errands</h2></header>
<div class="fp-panels-body"><details class="fp-details"><summary class="fp-details-summary">Menu</summary><div class="fp-details-body">
<nav class="fp-nav" aria-label="Projects"><ul role="list">${link("parts", ' aria-current="page"')}${link("weather")}</ul></nav>
<nav class="fp-nav" aria-label="Errands"><ul role="list">${link("settings")}</ul></nav></div></details></div></div>
<main id="main" class="fp-panels" data-variant="panes" data-layout="sidebar" style="--fp-panels-side:24rem">
<section class="fp-panels-panel" id="tasks" data-front><header class="fp-panels-head"><h2 class="fp-panels-title">parts</h2><button type="button" class="fp-button">New task</button></header>
<div class="fp-panels-body"><ul role="list" class="fp-list" data-layout="stack">
${row("Export", ">Done", "export")}${row("Upload", ' data-state="failed">Failed', "upload")}${row("Check", ">Running", "check", ' aria-current="true"')}${row("Print", ">Done", "print")}</ul></div></section>
<section class="fp-panels-panel" id="check" data-reading><header class="fp-panels-head"><div class="fp-panels-back"><a class="fp-button" data-variant="underline" href="#tasks">Tasks</a></div><span class="fp-state">Running</span><button type="button" class="fp-button">Stop</button></header>
<div class="fp-panels-body"><header class="fp-intro"><h1 class="fp-intro-title">Check</h1><p class="fp-intro-lead">Reads every color.</p></header>
<dl class="fp-facts" data-layout="columns">${["Agent", "Started", "Took", "Branch"].map(fact).join("")}</dl>
<section class="fp-section" id="log"><div class="fp-section-head"><h2 class="fp-section-title">Log</h2></div><div class="fp-steps"><progress class="fp-steps-bar" value="7" max="10" aria-label="Checks done"></progress>
<details class="fp-steps-step"><summary class="fp-steps-head"><span class="fp-steps-name">astro</span></summary><ul role="list" class="fp-steps-lines"><li><span>Light</span></li></ul></details></div></section></div></section></main></div>`;
    const at = async (page: Page, selector: string) => {
      const boxes = await page.locator(selector).evaluateAll((all) =>
        all.map((e) => {
          const { left, right, top, bottom } = e.getBoundingClientRect();
          return { left, right, top, bottom };
        }),
      );
      return boxes;
    };
    const on = async (width: number, height = 900, html = app) => {
      const page = await open(html);
      await page.setViewportSize({ width, height });
      return page;
    };

    /** Waits until the nav has folded or unfolded. No list of animations has this one, so settle() can't. */
    const folded = (page: Page, opacity: "0" | "1") =>
      expect
        .poll(() =>
          page
            .locator("#side details")
            .evaluate((e) => getComputedStyle(e, "::details-content").opacity),
        )
        .toBe(opacity);

    test("the hairlines beside each other are one line", async () => {
      const page = await on(1440);
      const heads = await at(page, ".fp-panels-head");
      expect(heads.map((h) => h.bottom)).toEqual([64, 64, 64]);
      expect((await at(page, ".fp-list-row")).map((r) => r.bottom)).toEqual([144, 224, 304, 384]);
      expect((await at(page, ".fp-facts")).map((f) => [f.top, f.bottom])).toEqual([[223, 304]]);
      // The bar is 1 hairline thicker than the line it lies on.
      expect((await at(page, ".fp-steps-bar")).map((b) => [b.top, b.bottom])).toEqual([[383, 385]]);
      const [side] = await at(page, "#side");
      const [tasks] = await at(page, "#tasks");
      const [first] = await at(page, ".fp-list-row");
      expect([side?.right, tasks?.left]).toEqual([240, 241]);
      expect([first?.left, first?.right]).toEqual([tasks?.left, tasks?.right]);
      const [project] = await at(page, ".fp-nav-link");
      expect([project?.left, project?.right]).toEqual([side?.left, side?.right]);
      // The fill of the current row stands between its hairlines.
      const inset = await page.evaluate(() => {
        const row = document.querySelector(".fp-list-row:has([aria-current])")!;
        const { top, bottom, left, right } = getComputedStyle(row, "::before");
        return [top, bottom, left, right];
      });
      expect(inset).toEqual(["0px", "0px", "0px", "0px"]);
    });

    test("the heads are as tall when a control is larger or smaller", async () => {
      const compact = await on(1440, 900, `<div data-density="compact">${app}</div>`);
      expect((await at(compact, ".fp-panels-head")).map((h) => h.bottom)).toEqual([52, 52, 52]);
      const context = await browser.newContext({ hasTouch: true, isMobile: true });
      const css = readFileSync(join(import.meta.dirname, "../dist/css/all.css"), "utf8");
      const phone = await context.newPage();
      await phone.setContent(
        `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><style>${css}</style><body>${app}`,
      );
      await phone.setViewportSize({ width: 1180, height: 820 });
      expect((await at(phone, ".fp-panels-head")).map((h) => h.bottom)).toEqual([72, 72, 72]);
      // In the bar, the button and the title are level.
      await phone.setViewportSize({ width: 390, height: 844 });
      const [title] = await at(phone, "#side .fp-panels-title");
      const [menu] = await at(phone, "#side summary");
      expect(title!.top + title!.bottom).toBe(menu!.top + menu!.bottom);
      await context.close();
    });

    test("the text that is read is no wider than a line should be, and nothing makes it narrower", async () => {
      const page = await on(1920, 420);
      const text = async () => (await at(page, ".fp-facts, #check .fp-button"))[0]!;
      const before = await text();
      expect(before.right - before.left).toBeLessThanOrEqual(672);
      const gutter = (part: string) =>
        page
          .locator(`#check > ${part}`)
          .evaluate((e) => [getComputedStyle(e).scrollbarGutter, getComputedStyle(e).overflowY]);
      expect(await gutter(".fp-panels-head")).toEqual(["stable", "hidden"]);
      expect(await gutter(".fp-panels-body")).toEqual(["stable", "auto"]);
      await page.locator(".fp-steps-head").click();
      expect(await text()).toEqual(before);
    });

    test("an open nav leaves room for what is under it, and scrolls", async () => {
      const page = await on(
        1000,
        400,
        app.replace("</ul></nav>", `${link("x").repeat(20)}</ul></nav>`),
      );
      await page.locator("summary", { hasText: "Menu" }).click();
      await folded(page, "1");
      expect((await at(page, "#tasks"))[0]!.top).toBeLessThanOrEqual(201);
      const last = page.getByRole("link", { name: "settings" });
      await last.focus();
      const box = (await last.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(200);
    });

    test("a nav in details above some text is not the sidebar", async () => {
      const other = `<details class="fp-details"><summary class="fp-details-summary">Other pages</summary><div class="fp-details-body"><nav class="fp-nav" aria-label="Other pages"><ul role="list">${link("other")}</ul></nav></div></details>`;
      const page = await on(1200, 800, app.replace('<header class="fp-intro">', `${other}$&`));
      const [tasks] = await at(page, "#tasks");
      const [check] = await at(page, "#check");
      expect(check!.top).toBe(tasks!.top);
      const summary = page.locator("summary", { hasText: "Other pages" });
      expect((await summary.boundingBox())!.y).toBeGreaterThan(64);
    });

    test("the nav is in its place, or behind a button in a bar where there is no room", async () => {
      const page = await on(1440);
      const menu = page.locator("summary", { hasText: "Menu" });
      const [projects, app] = [page.locator(".fp-nav").first(), page.locator(".fp-nav").last()];
      expect(await menu.isVisible()).toBe(false);
      expect(await projects.isVisible()).toBe(true);
      // Held open, it is also not faded out or cut off, as closed details are.
      const held = await page.locator("#side details").evaluate((e) => {
        const { opacity, height } = getComputedStyle(e, "::details-content");
        return [opacity, Number.parseFloat(height) > 800];
      });
      expect(held).toEqual(["1", true]);
      // The one for the whole app stands at the bottom.
      expect((await app.boundingBox())!.y).toBeGreaterThan(800);

      await page.setViewportSize({ width: 1000, height: 900 });
      await folded(page, "0");
      expect(await projects.isVisible()).toBe(false);
      expect((await at(page, "#tasks"))[0]?.top).toBe(64);
      const button = (await menu.boundingBox())!;
      expect([button.y, button.x + button.width]).toEqual([16, 976]);
      await menu.click();
      await folded(page, "1");
      expect(await app.isVisible()).toBe(true);
      expect((await at(page, "#tasks"))[0]?.top).toBeGreaterThan(200);
      expect(await menu.boundingBox()).toEqual(button);
    });

    test("in a narrow place one shows, and a link shows the other", async () => {
      const page = await on(390);
      const [tasks, check] = [page.locator("#tasks"), page.locator("#check")];
      const back = page.getByRole("link", { name: "Tasks" });
      const fill = () =>
        page.evaluate(() => {
          const row = document.querySelector(".fp-list-row:has([aria-current])")!;
          return getComputedStyle(row, "::before").content;
        });
      expect([await tasks.isVisible(), await check.isVisible()]).toEqual([true, false]);
      // Nothing is open beside it.
      expect(await fill()).toBe("none");
      await page.getByRole("link", { name: "Check" }).click();
      expect([await tasks.isVisible(), await check.isVisible()]).toEqual([false, true]);
      // Something in it can be named too, and it stays.
      await page.evaluate(() => (location.hash = "log"));
      expect([await tasks.isVisible(), await check.isVisible()]).toEqual([false, true]);
      await back.click();
      expect([await tasks.isVisible(), await check.isVisible()]).toEqual([true, false]);

      await page.setViewportSize({ width: 900, height: 900 });
      expect([await tasks.isVisible(), await check.isVisible()]).toEqual([true, true]);
      expect(await back.isVisible()).toBe(false);
      expect(await fill()).toBe('""');
    });

    test("each scrolls on its own, and the whole row comes into view with the focus", async () => {
      const page = await on(1440, 300);
      const list = page.locator("#tasks .fp-panels-body");
      const seen = async () => {
        const box = (await list.boundingBox())!;
        const row = (await page
          .locator(".fp-list-row", { has: page.locator(":focus") })
          .boundingBox())!;
        return row.y >= box.y && row.y + row.height <= box.y + box.height;
      };
      await page.getByRole("button", { name: "New task" }).focus();
      for (let i = 0; i < 4; i++) {
        await page.keyboard.press("Tab");
        expect(await seen()).toBe(true);
      }
      for (let i = 0; i < 3; i++) {
        await page.keyboard.press("Shift+Tab");
        expect(await seen()).toBe(true);
      }
      expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(300);
    });
  });

  test("a rail between 2 main parts is beside both, or between them on a phone", async () => {
    const part = (name: string, text: string, lines = 9) =>
      `<div class="fp-page-${name}" id="${name}">${text.repeat(lines)}</div>`;
    const words = "<p>Text</p>";
    const main = part("main", words);
    const boxes = async (inside: string, side: string, width: number) => {
      const page = await open(
        `<main class="fp-page"${side}><h1>Title</h1>${inside}<p>End</p></main>`,
      );
      await page.setViewportSize({ width, height: 800 });
      return page.locator(".fp-page > *").evaluateAll((all) =>
        all.map((e) => {
          const { left, top, bottom } = e.getBoundingClientRect();
          return { left, top, bottom };
        }),
      );
    };
    for (const side of ["", ' data-rail="start"']) {
      const inside = main + part("rail", words) + main;
      const [, first, rail, second, end] = await boxes(inside, side, 1400);
      expect(rail!.left > first!.left).toBe(side === "");
      expect(second!.left).toBe(first!.left);
      expect(second!.top - first!.bottom).toBeLessThan(80);
      expect(end!.top).toBeGreaterThan(second!.bottom);
      const narrow = await boxes(inside, side, 390);
      expect(narrow.map((b) => b.top)).toEqual(narrow.map((b) => b.top).toSorted((a, b) => a - b));
      expect(new Set(narrow.map((b) => b.left)).size).toBe(1);
    }
    // A rail that is taller than both leaves its room at the end.
    const few = part("main", words, 3);
    const [, short, , after] = await boxes(few + part("rail", words, 14) + few, "", 1400);
    expect(after!.top - short!.bottom).toBeLessThan(80);
    // After a title and with 1 main part, the rail takes no row more than it needs.
    const [, only, , end] = await boxes(main + part("rail", ""), "", 1400);
    expect(end!.top - only!.bottom).toBeLessThan(80);
  });

  /** What a button opens over the page, and what stands beside that button in the markup. */
  const panels = async () => [
    (await example("menu", "Actions for one thing")).replace(/^<button.*/, ""),
    "<div popover>A few words</div>",
    "<dialog>A question</dialog>",
  ];
  const button = `<button type="button" class="fp-button" data-variant="underline">Actions</button>`;
  const draw = (page: Page, html: string) =>
    page.locator("body").evaluate((body, inside) => {
      body.innerHTML = inside;
    }, html);
  const boxes = (page: Page, selector: string) =>
    page.locator(selector).evaluateAll((all) =>
      all.map((e) => {
        const { left, right, top, bottom } = e.getBoundingClientRect();
        return { left, right, top, bottom };
      }),
    );

  const name = `<a class="fp-list-name" href="#login">Fix the login redirect</a>`;
  const state = `<span class="fp-state" data-state="waiting">Needs review</span>`;
  const list = (rows: string[], style = "") =>
    `<ul role="list" class="fp-list"${style}>${rows.map((r) => `<li class="fp-list-row">${r}</li>`).join("")}</ul>`;
  const columns = ' style="--fp-list-columns:minmax(0, 1fr) auto auto"';

  test("the last cell ends the row, also when a cell is left out or a panel follows", async () => {
    const text = `<span class="fp-list-text">Sends people back to the page they came from</span>`;
    const end = `<span class="fp-list-end">4 min</span>`;
    const all = (panel: string) =>
      list(
        [state + button, button, state + end, end].map((cells) => name + cells + panel),
        columns,
      ) +
      list([text + button, button, text + end + button, ""].map((cells) => name + cells + panel));
    const page = await open(all(""));
    for (const width of [1200, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await draw(page, all(""));
      const plain = await boxes(page, ".fp-list-row, .fp-list-row > *");
      const [{ left: start, right: edge } = { left: 0, right: 0 }] = plain;
      // Of a date and a button after it, a narrow row keeps the date beside the name.
      const last = ".fp-list-row > :last-child:not(.fp-list-name, .fp-list-end + *)";
      const ends = (await boxes(page, last)).map((b) => b.right);
      expect(ends, `at ${width}`).toEqual(Array(6).fill(edge));
      const [after] = await boxes(page, ".fp-list-text ~ .fp-list-end + .fp-button");
      if (width === 390) expect(after?.left).toBe(start);
      for (const panel of await panels()) {
        await draw(page, all(panel));
        const cells = ".fp-list-row, .fp-list-row > :not([popover], dialog)";
        expect(await boxes(page, cells), panel).toEqual(plain);
      }
    }
  });

  test("a group of fields sets the row layout for all in it, as each of them can itself", async () => {
    const group = await example("switch", "In a page of settings");
    const set = await example("field", "A few controls, one question");
    const said = group.replace("</div>", `</div>${set}`);
    const each = said
      .replace(' data-layout="row"', "")
      .replaceAll(/class="fp-(?:switch|field)"/g, '$& data-layout="row"');
    expect(each).not.toBe(said);
    const page = await open("");
    const head = `<div class="fp-section-head"><h2 class="fp-section-title">Backup</h2></div>`;
    const within = [
      (html: string) => html,
      (html: string) => `<form>${html}</form>`,
      (html: string) => `<form><div class="fp-stack">${html}</div></form>`,
    ];
    for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 900 });
      for (const around of within) {
        const drawn = async (html: string) => {
          await draw(page, `<section class="fp-section">${head}${around(html)}</section>`);
          return boxes(page, ".fp-section *");
        };
        const plain = await drawn(said.replace(' data-layout="row"', ""));
        const row = await drawn(said);
        expect(row, `${around("")} at ${width}`).toEqual(await drawn(each));
        expect(row).not.toEqual(plain);
      }
    }
  });

  test("a list makes the columns that its fullest row needs", async () => {
    const text = `<span class="fp-list-text">Sends people back to the page they came from</span>`;
    const end = `<span class="fp-list-end">4 min</span>`;
    const page = await open("");
    const tracks = async (rows: string[], style = "") => {
      await draw(page, list(rows, style));
      return page.locator(".fp-list").evaluate((e) => getComputedStyle(e).gridTemplateColumns);
    };
    const cases: [string[], string][] = [
      [[""], "minmax(0, 1fr)"],
      [[state], "minmax(0, 1fr) auto"],
      [["", state + end, end], "minmax(0, 1fr) auto auto"],
      [[state + end + button], "minmax(0, 1fr) auto auto auto"],
      [["", text], "minmax(0, 12rem) minmax(0, 1fr)"],
      [[text + end, state], "minmax(0, 12rem) minmax(0, 1fr) auto"],
      [[text + state + end, text], "minmax(0, 12rem) minmax(0, 1fr) auto auto"],
    ];
    for (const [cells, columns] of cases) {
      const rows = cells.map((cell) => name + cell);
      const own = await tracks(rows);
      expect(own, columns).toBe(await tracks(rows, ` style="--fp-list-columns:${columns}"`));
      expect(own.split(" ").length, columns).toBe(columns.split(/ (?!0|1)/).length);
      for (const panel of await panels())
        expect(await tracks(rows.map((row) => row + panel)), panel).toBe(own);
    }
  });

  test("what ends a row stands there as in a list of its own", async () => {
    const cells = [
      `<span class="fp-list-end">2026-11-30</span>`,
      `<button type="button" class="fp-button" data-variant="icon" aria-label="Actions"></button>`,
      button,
      `<button type="button" class="fp-button">Add</button>`,
      `<a href="#log">Log</a>`,
    ].map((cell) => name + cell);
    const alone = cells.map((cell) => list([cell], columns)).join("");
    const page = await open("");
    for (const width of [1200, 320]) {
      await page.setViewportSize({ width, height: 800 });
      const ends = async (html: string) => {
        await draw(page, html);
        const all = await boxes(page, ".fp-list-row > :last-child");
        return all.map(({ left, right }) => [left, right]);
      };
      expect(await ends(list(cells, columns)), `at ${width}`).toEqual(await ends(alone));
    }
  });

  test("on a phone, a row takes no room from the names in other rows", async () => {
    const menu = await example("menu", "Actions for one thing");
    const rows = [state + button, button, state, menu, `<a href="#log">Log</a>`].map(
      (cells) => name + cells,
    );
    const alone = rows.map((row) => list([row], columns)).join("");
    const page = await open("");
    await page.setViewportSize({ width: 320, height: 800 });
    const names = async (html: string) => {
      await draw(page, html);
      return (await boxes(page, ".fp-list-name")).map((b) => b.right - b.left);
    };
    const own = await names(alone);
    expect(await names(list(rows, columns))).toEqual(own);
    // With only a button beside it, it has all that the button leaves.
    expect(own[1]).toBeGreaterThan(200);
  });

  test("a panel in an item takes no place among its facts and its actions", async () => {
    const all = (
      panel: string,
    ) => `<ul role="list" class="fp-item-list" style="--fp-item-meta:9rem">
<li class="fp-item"><span class="fp-item-name">Nightly backup</span>
<div class="fp-item-meta"><span>agents</span><span>12 min</span>${panel}</div>
<div class="fp-item-actions">${button}${panel}</div></li></ul>`;
    const page = await open(all(""));
    for (const width of [1200, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await draw(page, all(""));
      const cells = ".fp-item, .fp-item > *, .fp-item > div > :not([popover], dialog)";
      const plain = await boxes(page, cells);
      for (const panel of await panels()) {
        await draw(page, all(panel));
        expect(await boxes(page, cells), panel).toEqual(plain);
      }
    }
  });

  test("the facts end a tile, and the rest of it stays together at the top", async () => {
    const picture = `<div class="fp-grid-picture"></div>`;
    const name = (words: string) => `<a class="fp-grid-name" href="#comb">${words}</a>`;
    const text = (words: string) => `<p class="fp-grid-text">${words}</p>`;
    const meta = `<div class="fp-grid-meta"><span>41 g</span><span>15 min</span></div>`;
    const [short, long] = ["Bag comb", "Bag comb for a pegboard with 6 hooks of any size"];
    const grids = [
      [text(short), text(long)].map((words) => picture + name(short) + words + meta),
      [short, long].map((words) => picture + name(words) + meta),
      [text(short), text(long)].map((words) => name(short) + words + meta),
      [short, long].map((words) => picture + name(short) + text(words)),
      [name(short) + text(long) + meta, name(short) + meta].map((words) => picture + words),
    ];
    const page = await open(
      grids
        .map((all) => all.map((tile) => `<li class="fp-grid-tile">${tile}</li>`).join(""))
        .map((all) => `<ul role="list" class="fp-grid" style="--fp-grid-min:10rem">${all}</ul>`)
        .join(""),
    );
    await page.setViewportSize({ width: 390, height: 800 });
    const tiles = await page.locator(".fp-grid-tile").evaluateAll((all) =>
      all.map((tile) => {
        const { top, bottom } = tile.getBoundingClientRect();
        const parts = [...tile.children].map((e) => e.getBoundingClientRect());
        const facts = tile.querySelector(".fp-grid-meta")?.getBoundingClientRect();
        const spaces = parts.slice(1).map((b, i) => b.top - parts[i]!.bottom);
        // Between the picture and the name is the space of the picture. Before the facts is what is left.
        const own = tile.querySelector(".fp-grid-picture") ? spaces.shift() : 0;
        if (facts) spaces.pop();
        return { top, own, spaces, end: facts && bottom - facts.bottom };
      }),
    );
    // 2 side by side, or the test says nothing.
    for (let i = 0; i < tiles.length; i += 2) expect(tiles[i]!.top).toBe(tiles[i + 1]!.top);
    expect(tiles.map((t) => t.end)).toEqual([0, 0, 0, 0, 0, 0, undefined, undefined, 0, 0]);
    expect(tiles.flatMap((t) => t.spaces).filter((space) => space !== 0)).toEqual([]);
    expect(new Set(tiles.map((t) => t.own))).toEqual(new Set([8, 0]));
    // What a site puts there itself keeps its size.
    await draw(
      page,
      `<ul role="list" class="fp-grid" style="--fp-grid-min:10rem">${[short, long].map((words) => `<li class="fp-grid-tile">${picture}${name(words)}${button}</li>`).join("")}</ul>`,
    );
    const sizes = (await boxes(page, ".fp-grid-tile > button")).map((b) => b.bottom - b.top);
    expect(sizes).toEqual([32, 32]);
  });

  test("a state, a word and a button in the facts of a tile stand on one line", async () => {
    const state = `<span class="fp-state" data-state="waiting"><span><i>In progress</i></span></span>`;
    const button = `<button type="button" class="fp-button" data-variant="underline"><span><i>Install</i></span></button>`;
    const page = await open(
      `<ul role="list" class="fp-grid"><li class="fp-grid-tile"><a class="fp-grid-name" href="#a">A</a><div class="fp-grid-meta"><span><i>pi</i></span>${state}${button}</div></li></ul>`,
    );
    const bottoms = (await boxes(page, ".fp-grid-meta i")).map((b) => b.bottom);
    expect(bottoms).toHaveLength(3);
    expect(new Set(bottoms).size).toBe(1);
  });

  test("the copy button ends a command, also when it goes under the text", async () => {
    const page = await open(
      `<div style="width:14rem">${await example("command", "One command")}</div>`,
    );
    const [frame] = await boxes(page, ".fp-command");
    const [text] = await boxes(page, ".fp-command > :first-child");
    const [button] = await boxes(page, ".fp-command > .fp-copy");
    const [label] = await boxes(page, ".fp-copy > :first-child");
    expect(button!.top).toBeGreaterThanOrEqual(text!.bottom - 1);
    expect(frame!.right - label!.right).toBe(16);
  });

  test("a word too long for its line breaks after a sign, and is copied as it was", async () => {
    const command = "npx skills add 'nickolaj-jepsen/agents#dist@grill-me'";
    const { Command } = await import("../src/components/command/command.tsx");
    const html = renderToStaticMarkup(createElement(Command, { command }));
    const page = await open(`<div id="place">${html}</div>`);
    const linesAt = (width: number) =>
      page.locator(".fp-command-text").evaluate((code, rem) => {
        document.getElementById("place")!.style.width = `${rem}rem`;
        const found: string[] = [];
        let last = -1;
        const walk = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
        for (let node = walk.nextNode(); node; node = walk.nextNode())
          for (let i = 0; i < node.textContent!.length; i++) {
            const range = document.createRange();
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            const { top } = range.getBoundingClientRect();
            const letter = node.textContent![i]!;
            if (top > last + 4) found.push(letter);
            else found.push(found.pop()! + letter);
            last = Math.max(last, top);
          }
        return found.map((line) => line.trim());
      }, width);
    for (let width = 15; width <= 30; width++) {
      const lines = await linesAt(width);
      expect(lines.length).toBeGreaterThan(1);
      for (const line of lines.slice(0, -1))
        expect(line, `${width}rem`).toMatch(/(add|skills|[-/@#])$/);
    }
    await page.getByRole("button").click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(command);
  });

  test("a long name in a narrow list row keeps clear of what ends the row", async () => {
    const page = await open(
      `<div style="width:14rem"><ul role="list" class="fp-list"><li class="fp-list-row"><a class="fp-list-name" href="#a">manifest-reference-of-the-parts.md</a><span class="fp-list-end">GitHub</span></li></ul></div>`,
    );
    const [name] = await boxes(page, ".fp-list-name");
    const [end] = await boxes(page, ".fp-list-end");
    expect(end!.left - name!.right).toBeGreaterThanOrEqual(12);
  });

  test("the focus on a link in the masthead leaves the page where it is", async () => {
    const page = await open(
      `${await example("masthead", "Name and links")}<main style="height:5000px"></main>`,
    );
    await page.evaluate(() => scrollTo(0, 1500));
    for (const link of await page.locator(".fp-masthead a").all()) {
      await link.focus();
      expect(await page.evaluate(() => scrollY)).toBe(1500);
    }
    // One that doesn't stay has to come back into view.
    await page.setViewportSize({ width: 1200, height: 400 });
    await page.getByRole("main").evaluate((main) => {
      (document.activeElement as HTMLElement).blur();
      main.scrollIntoView({ block: "end" });
    });
    await page.locator(".fp-masthead a").last().focus();
    expect(await page.evaluate(() => scrollY)).toBeLessThan(40);
  });

  /** How far the hairline of the masthead is above where it ends up. */
  const lineAbove = (page: Page) =>
    page.locator(".fp-masthead").evaluate((e) => {
      const { transform } = getComputedStyle(e, "::after");
      return Math.abs(Math.round(new DOMMatrix(transform === "none" ? "" : transform).f));
    });

  test("the hairline of the masthead goes under the words when the page scrolls", async () => {
    const bar = await example("masthead", "Name and links");
    const page = await open(`${bar}<main style="height:5000px"></main>`);
    const [atRest] = await boxes(page, ".fp-masthead");
    expect(atRest!.bottom).toBe(72);
    expect(await lineAbove(page)).toBe(24);
    await page.evaluate(() => scrollTo(0, 24));
    await expect.poll(() => lineAbove(page)).toBe(0);
    await page.evaluate(() => scrollTo(0, 1500));
    const [stays] = await boxes(page, ".fp-masthead");
    expect(stays!.bottom).toBe(48);
    // On a page that doesn't scroll it is between the words, and so it is in one that scrolls away.
    expect(await lineAbove(await open(bar))).toBe(24);
    const away = bar.replace('class="fp-masthead"', '$& data-position="static"');
    const gone = await open(`${away}<main style="height:5000px"></main>`);
    await gone.evaluate(() => scrollTo(0, 1500));
    expect(await lineAbove(gone)).toBe(24);
    expect((await boxes(gone, ".fp-masthead"))[0]!.bottom).toBeLessThan(0);
  });

  test("the hairline of the masthead still moves when Vite has minified it", async () => {
    const result = await build({
      root: join(import.meta.dirname, ".."),
      configFile: false,
      logLevel: "error",
      // As Astro builds. For older browsers it leaves the timeline alone.
      build: { write: false, target: "esnext", rolldownOptions: { input: "dist/css/all.css" } },
    });
    const files = [result].flat().flatMap((r) => ("output" in r ? r.output : []));
    const css = files.find((f) => f.fileName.endsWith(".css"));
    if (css?.type !== "asset") throw new Error("Vite gave no stylesheet");
    const page = await open(
      `${await example("masthead", "Name and links")}<main style="height:5000px"></main>`,
      { files: { "/css/all.css": String(css.source) } },
    );
    expect(await lineAbove(page)).toBe(24);
    await page.evaluate(() => scrollTo(0, 24));
    await expect.poll(() => lineAbove(page)).toBe(0);
  });

  test("on a phone the links stay, and the name comes back for the focus", async () => {
    for (const name of ["5 links", "Icons at the end"]) {
      const page = await open(
        `${await example("masthead", name)}<main style="height:5000px"></main>`,
      );
      await page.setViewportSize({ width: 390, height: 800 });
      await page.evaluate(() => scrollTo(0, 1500));
      const top = async (part: string) =>
        Math.round((await boxes(page, `.fp-masthead-${part}`))[0]!.top);
      expect(await top("nav")).toBe(0);
      expect(await top("brand")).toBe(-48);
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => document.activeElement!.className)).toBe(
        "fp-masthead-brand",
      );
      expect(await top("brand")).toBe(0);
      expect(await page.evaluate(() => scrollY)).toBe(1500);
    }
    // With 2 there is only one row, so all of it stays.
    const page = await open(
      `${await example("masthead", "Name and links")}<main style="height:5000px"></main>`,
    );
    await page.setViewportSize({ width: 390, height: 800 });
    await page.evaluate(() => scrollTo(0, 1500));
    expect((await boxes(page, ".fp-masthead-brand"))[0]!.top).toBe(0);
  });

  test("the mark in the masthead goes from page to page", async () => {
    const bar = (await example("masthead", "Name and links")).replace("#parts", "/parts");
    const head = `<script>addEventListener("pagereveal", (e) => { window.moved = !!e.viewTransition; e.viewTransition?.ready.then(() => { window.groups = document.getAnimations().map((a) => a.effect.pseudoElement).filter((p) => p?.includes("group")); }, () => {}); });</script>`;
    // The example in the main part has the same names, and would stop it.
    const page = await open(`${bar}<main>${bar}</main>`, { head });
    if (!(await page.evaluate(() => "CSSViewTransitionRule" in window))) return;
    const go = async () => {
      await page.getByRole("link", { name: "Parts" }).first().click();
      await page.waitForURL("**/parts");
    };
    await go();
    const groups = () => page.evaluate(() => (window as unknown as { groups?: string[] }).groups);
    await expect.poll(groups).toContain("::view-transition-group(fp-masthead-mark)");
    await page.goto("https://fp.test/");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await go();
    expect(await page.evaluate(() => (window as unknown as { moved: boolean }).moved)).toBe(false);
  });

  test("facts take a line of their own in a row, and don't shrink to nothing", async () => {
    const facts = await example("facts", "A few values, and short labels");
    const page = await open(
      `<div class="fp-row" style="width:30rem"><span>uniflag</span>${facts}</div>`,
    );
    const [box] = await boxes(page, ".fp-facts");
    expect(box!.right - box!.left).toBe(480);
  });

  test("the text in a field is large enough for a phone, and the field no taller for it", async () => {
    const html = `<input class="fp-input" aria-label="A"><textarea class="fp-input" aria-label="B"></textarea>
<span class="fp-select"><select aria-label="C"><option>40</option></select></span>`;
    const sizes = (page: Page) =>
      page
        .locator("input, textarea, select")
        .evaluateAll((all) =>
          all.map((e) => [getComputedStyle(e).fontSize, (e as HTMLElement).offsetHeight]),
        );
    const context = await browser.newContext({ hasTouch: true, isMobile: true });
    const phone = await context.newPage();
    const css = readFileSync(join(import.meta.dirname, "../dist/css/all.css"), "utf8");
    await phone.setContent(`<style>${css}</style>${html}`);
    // What a control and 3 lines take there, whatever the size of the text.
    expect(await sizes(phone)).toEqual([40, 88, 40].map((height) => ["16px", height]));
    expect(await sizes(await open(html))).toEqual([32, 80, 32].map((height) => ["15px", height]));
  });

  test("the path of a file in a summary breaks where it has to", async () => {
    const page = await open(
      `<details class="fp-details"><summary class="fp-details-summary">packages/design/src/components/${"long-".repeat(9)}name.ts</summary></details>`,
    );
    await page.setViewportSize({ width: 390, height: 800 });
    const over = () => {
      const { scrollWidth, clientWidth } = document.documentElement;
      return scrollWidth - clientWidth;
    };
    expect(await page.evaluate(over)).toBeLessThanOrEqual(0);
  });

  test("words with code in a summary run on as text, and break between words", async () => {
    const summary = (words: string) =>
      `<details class="fp-details"><summary class="fp-details-summary">${words}</summary></details>`;
    const page = await open(
      summary("Use <code>pnpm</code> to install it in a repository with many packages"),
    );
    await page.setViewportSize({ width: 390, height: 800 });
    const [long] = await page.locator("summary").evaluateAll((all) =>
      all.map((e) => {
        const code = e.querySelector("code")?.getClientRects() ?? [];
        return { height: e.getBoundingClientRect().height, pieces: code.length };
      }),
    );
    // 2 lines, and the code in one piece.
    expect(long).toEqual({ height: 64, pieces: 1 });
  });

  test("the contents mark the heading the reader is at", async () => {
    const text = `<div style="height:80vh"></div>`;
    const page = await open(
      `<nav class="fp-contents" aria-label="On this page" data-fp-contents style="position:fixed"><ul role="list">
${["one", "two", "three"].map((id) => `<li><a class="fp-contents-link" href="#${id}">${id}</a></li>`).join("")}
</ul></nav><main style="margin-left:20rem">${["one", "two", "three"].map((id) => `<h2 id="${id}">${id}</h2>${text}`).join("")}</main>`,
    );
    const marked = () => page.locator('.fp-contents-link[aria-current="true"]').allInnerTexts();
    await expect.poll(marked).toEqual(["one"]);
    await page.mouse.move(600, 300);
    await page.mouse.wheel(0, 650);
    await expect.poll(marked).toEqual(["two"]);
    await page.getByRole("link", { name: "three" }).click();
    await expect.poll(marked).toEqual(["three"]);
  });

  test("a rail that followed the reader is back at its start when the page is", async () => {
    const ids = Array.from({ length: 30 }, (_, i) => `part-${i}`);
    const page = await open(
      `<div id="rail" style="position:fixed;height:300px;overflow:auto"><p style="height:400px">Above the list</p><nav class="fp-contents" aria-label="On this page" data-fp-contents><ul role="list">
${ids.map((id) => `<li><a class="fp-contents-link" href="#${id}">${id}</a></li>`).join("")}
</ul></nav></div><main style="margin-left:20rem">${ids.map((id) => `<h2 id="${id}">${id}</h2><div style="height:30vh"></div>`).join("")}</main>`,
    );
    const at = () => page.evaluate(() => document.getElementById("rail")!.scrollTop);
    // Moving the rail by hand before the page has moved is left alone.
    await page.evaluate(() => (document.getElementById("rail")!.scrollTop = 40));
    await page.evaluate(() => dispatchEvent(new Event("resize")));
    await page.waitForTimeout(100);
    expect(await at()).toBe(40);
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await expect.poll(at).toBeGreaterThan(100);
    await page.evaluate(() => scrollTo(0, 0));
    await expect.poll(at).toBe(0);
  });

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
    /** What is under way on this element and its parts, by the part and the property. */
    const under = (page: Page, selector: string) =>
      page.evaluate((selector) => {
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
        await page.getByRole("button", { name, exact: true }).click();
        expect(await under(page, root)).toEqual(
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
      await page.getByRole("button", { name: "Delete 3 recordings" }).click();
      expect(await under(page, "dialog")).toEqual(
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
      await page.getByRole("checkbox").check();
      expect(await under(page, ".fp-checkbox")).toContain("::before clip-path");
      await settle(page);
      await page.getByRole("checkbox").uncheck();
      expect(await under(page, ".fp-checkbox")).not.toContain("::before clip-path");
      await page.getByRole("radio").check();
      expect(await under(page, ".fp-radio")).toContain("::before scale");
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

  test("the scripts share one MutationObserver, and tabs clone rich titles safely", async () => {
    const page = await open(
      `<div class="fp-tabs" role="group" aria-label="Install with" data-fp-tabs>
<div class="fp-tabs-list"></div>
<section class="fp-tabs-panel" id="nix"><h3 class="fp-tabs-title">Use <code>nix</code></h3><p>First</p></section>
<section class="fp-tabs-panel" id="npm"><h3 class="fp-tabs-title">Use <code>npm</code></h3><p>Second</p></section>
</div><p id="other">Hello</p>`,
    );
    const entries = await page.evaluate(() => {
      const hub = (document as unknown as Record<symbol, { entries: unknown[] }>)[
        Symbol.for("fireproof.observe")
      ];
      return hub?.entries.length ?? 0;
    });
    expect(entries).toBe(6);
    expect(await page.locator('[role="tab"] code').allInnerTexts()).toEqual(["nix", "npm"]);
    await page.evaluate(() => {
      document.getElementById("other")!.textContent = "Updated";
    });
    expect(await page.getByRole("tab", { selected: true }).innerText()).toBe("Use nix");
  });

  describe("accessibility tree", () => {
    test("tabs expose tablist, selected state, and active panel", async () => {
      const page = await open(await example("tabs", "Parts of one thing"));
      const snapshot = () => page.locator(".fp-tabs").ariaSnapshot();
      expect(await snapshot()).toContain('tablist "Bag comb"');
      expect(await snapshot()).toContain('tab "About" [selected]');
      expect(await snapshot()).toContain('tabpanel "About"');
      expect(await snapshot()).not.toContain('tabpanel "Files"');
      await page.getByRole("tab", { name: "About" }).focus();
      await page.keyboard.press("ArrowRight");
      expect(await snapshot()).toContain('tab "Files" [selected]');
      expect(await snapshot()).toContain('tabpanel "Files"');
      expect(await snapshot()).not.toContain('tabpanel "About"');
    });

    test("dialog exposes its title and actions while open", async () => {
      const page = await open(await example("dialog", "A question"));
      expect(await page.locator("body").ariaSnapshot()).not.toContain("dialog ");
      await page.getByRole("button", { name: "Delete 3 recordings" }).click();
      const openTree = await page.getByRole("dialog").ariaSnapshot();
      expect(openTree).toContain('heading "Delete 3 recordings?"');
      expect(openTree).toContain('button "Close"');
      expect(openTree).toContain('button "Keep them"');
      await page.keyboard.press("Escape");
      await settle(page);
      expect(await page.locator("body").ariaSnapshot()).not.toContain("dialog ");
    });

    test("menu, switch, slider, and theme picker expose roles and states", async () => {
      const page = await open(
        `${await example("menu", "Actions for one thing")}
${await example("switch", "In a page of settings")}
${await example("slider", "With its value")}
${await example("theme", "System, light or dark")}`,
      );
      await page.getByRole("button", { name: "Actions" }).first().click();
      const menuTree = await page.locator(".fp-menu:popover-open").ariaSnapshot();
      expect(menuTree).toContain("list:");
      expect(menuTree).toContain("button");
      await page.keyboard.press("Escape");

      const firstSwitch = page.getByRole("switch").first();
      const wasChecked = await firstSwitch.isChecked();
      await firstSwitch.click();
      expect(await firstSwitch.ariaSnapshot()).toContain(wasChecked ? "switch" : "[checked]");

      const slider = page.getByRole("slider", { name: "Layer height" });
      expect(await slider.getAttribute("aria-valuetext")).toBe("0.20 mm");

      const themeTree = await page.locator("[data-fp-theme]").ariaSnapshot();
      expect(themeTree).toContain('radiogroup "Theme"');
      expect(themeTree).toContain('radio "System" [checked]');
      await page.getByRole("radio", { name: "Dark" }).check();
      expect(await page.locator("[data-fp-theme]").ariaSnapshot()).toContain(
        'radio "Dark" [checked]',
      );
    });
  });
});
