/**
 * Uses the shared scripts the way a reader does, with a keyboard and a mouse in a real browser. It draws the
 * examples from `dist`, so build first. Without a browser these are skipped.
 */
import type { Browser, Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { CHROMIUM } from "../scripts/chromium.ts";
import { example, launch, openPage, settle, SITE } from "./browser.ts";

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

    test("does not search a picture of something, which is inert", async () => {
      const html = await example("filter", "Above a list");
      const row = '<li class="fp-list-row">';
      const page = await open(html.replace(row, `${row}<div inert>Restore defaults</div>`));
      await page.getByRole("searchbox").fill("restore");
      expect(await shown(page)).toEqual([]);
      await page.getByRole("searchbox").fill("bag");
      expect(await shown(page)).toEqual(["Bag comb"]);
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

  describe("a color input", () => {
    /** The first example in a form, with every event that reaches the page from its text field. */
    const drawn = async () => {
      const page = await open(
        `<form>${await example("color", "Typed or picked")}<button type="reset">Undo</button></form>`,
      );
      await page.evaluate(() => {
        const heard: string[] = ((window as unknown as { heard: string[] }).heard = []);
        const field = document.querySelector<HTMLInputElement>("#paper")!;
        for (const type of ["input", "change"])
          field.addEventListener(type, () => heard.push(`${type} ${field.value}`));
      });
      return {
        page,
        code: page.getByRole("textbox", { name: "Paper", exact: true }),
        swatch: page.getByLabel("Pick Paper"),
        heard: () =>
          page.evaluate(() => (window as unknown as { heard: string[] }).heard.splice(0)),
      };
    };

    test("writes what is picked as a code, and the page hears it from the text field", async () => {
      const { page, code, swatch, heard } = await drawn();
      await swatch.evaluate((e: HTMLInputElement) => {
        for (const value of ["#cf6a4b", "#cf6a4c"]) {
          e.value = value;
          e.dispatchEvent(new Event("input", { bubbles: true }));
        }
        e.dispatchEvent(new Event("change", { bubbles: true }));
      });
      expect(await code.inputValue()).toBe("#CF6A4C");
      expect(await heard()).toEqual(["input #CF6A4B", "input #CF6A4C", "change #CF6A4C"]);
      const sent = await page
        .locator("form")
        .evaluate((form: HTMLFormElement) => [...new FormData(form)]);
      expect(sent).toEqual([["paper", "#CF6A4C"]]);
    });

    test.each([
      ["#3aa99f", "#3AA99F"],
      ["3AA99F", "#3AA99F"],
      [" #abc ", "#AABBCC"],
      ["abc", "#AABBCC"],
    ])("takes %j, and writes it as %s when the field is left", async (typed, hex) => {
      const { code, swatch, heard } = await drawn();
      await code.fill(typed);
      expect(await swatch.inputValue()).toBe(hex.toLowerCase());
      expect(await code.inputValue()).toBe(typed);
      expect(await code.evaluate((e: HTMLInputElement) => e.validity.valid)).toBe(true);
      await code.blur();
      expect(await code.inputValue()).toBe(hex);
      expect(await heard()).toEqual([`input ${typed}`, `change ${hex}`]);
    });

    test.each(["#3aa9", "red", "##abc", "#ab c"])("leaves %j as it is typed", async (typed) => {
      const { code, swatch } = await drawn();
      await code.fill(typed);
      await code.blur();
      expect(await code.inputValue()).toBe(typed);
      expect(await code.evaluate((e: HTMLInputElement) => e.validity.patternMismatch)).toBe(true);
      expect(await swatch.inputValue()).toBe("#fffcf0");
    });

    test("follows a reset, a script of the page, and one that is drawn later", async () => {
      const { page, code, swatch } = await drawn();
      await code.fill("#abc");
      await page.getByRole("button").click();
      await expect.poll(() => swatch.inputValue()).toBe("#fffcf0");
      await code.evaluate((e: HTMLInputElement) => {
        e.value = "#000";
        e.dispatchEvent(new Event("input", { bubbles: true }));
      });
      expect(await swatch.inputValue()).toBe("#000000");
      await page.evaluate(() => {
        const later = document.createElement("div");
        later.innerHTML = `<span class="fp-color" data-fp-color><input type="color" id="later"><input value="#abc"></span>`;
        document.body.append(later);
      });
      await expect.poll(() => page.locator("#later").inputValue()).toBe("#aabbcc");
    });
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
    expect(entries).toBe(7);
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
