/** The components with state, in a real browser. They come from `dist`, so build first. */
import { join } from "node:path";
import type { Browser, Page } from "playwright-core";
import { renderToString } from "react-dom/server";
import { build, type Rolldown } from "vite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { CHROMIUM } from "../scripts/chromium.ts";
import { enlarged, launch, openPage, settle } from "./browser.ts";

let browser: Browser;
let files: Record<string, string>;

/** What the page and React had to say since the last time. */
const said = (page: Page): Promise<string[]> =>
  page.evaluate(() => (globalThis.said ??= []).splice(0));

async function open(path: string, html = ""): Promise<Page> {
  const page = await openPage(browser, `<div id="root">${html}</div>`, {
    path,
    script: "/app.js",
    files,
  });
  await page.locator("#root > *").first().waitFor({ state: "attached" });
  return page;
}
const focus = (page: Page): Promise<string | undefined> =>
  page.evaluate(() => {
    const at = document.activeElement;
    return at instanceof HTMLInputElement ? at.name || at.type : at?.textContent?.trim();
  });

describe.skipIf(!CHROMIUM)("React in a browser", () => {
  beforeAll(async () => {
    const [launched, built] = await Promise.all([
      launch(),
      build({
        configFile: false,
        logLevel: "error",
        root: join(import.meta.dirname, "react"),
        mode: "development",
        define: { "process.env.NODE_ENV": '"development"' },
        build: {
          write: false,
          minify: false,
          target: "esnext",
          rolldownOptions: {
            input: join(import.meta.dirname, "react/app.tsx"),
            output: { entryFileNames: "app.js", codeSplitting: false },
          },
        },
      }),
    ]);
    browser = launched;
    const { output } = built as Rolldown.RolldownOutput;
    files = Object.fromEntries(
      output.flatMap((file) => (file.type === "chunk" ? [[`/${file.fileName}`, file.code]] : [])),
    );
  });
  afterAll(() => browser?.close());

  describe("a dialog", () => {
    const title = (page: Page) => page.locator("dialog:modal > .fp-dialog-head h2").allInnerTexts();

    test("opens by state, starts in its first field, and tells state how it closed", async () => {
      const page = await open("/dialogs");
      await page.getByRole("button", { name: "Rename" }).click();
      expect(await title(page)).toEqual(["Rename it"]);
      expect(await focus(page)).toBe("to");
      await page.getByRole("button", { name: "Draw again" }).click();
      expect(await title(page)).toEqual(["Rename it"]);
      await page.getByRole("button", { name: "Save" }).click();
      await expect.poll(() => said(page)).toEqual(['closed by "rename", DIALOG']);
      expect(await focus(page)).toBe("Rename");
      // The answer of the last time is gone.
      await page.keyboard.press("Enter");
      await page.keyboard.press("Escape");
      await expect.poll(() => said(page)).toEqual(['closed by "", DIALOG']);
      await page.getByRole("button", { name: "Rename" }).click();
      await page.getByRole("button", { name: "Set state" }).click();
      await expect.poll(() => title(page)).toEqual([]);
    });

    test("doesn't take the closing of one inside it for its own", async () => {
      const page = await open("/dialogs");
      await page.getByRole("button", { name: "Rename" }).click();
      await page.getByRole("button", { name: "Ask" }).click();
      expect(await title(page)).toEqual(["Rename it", "Sure?"]);
      await page.keyboard.press("Escape");
      await expect.poll(() => said(page)).toEqual(["inner closed"]);
      expect(await title(page)).toEqual(["Rename it"]);
    });

    test("gives the focus back when it is taken out of the page", async () => {
      const page = await open("/dialogs");
      await page.getByRole("button", { name: "Mount", exact: true }).click();
      expect(await title(page)).toEqual(["Mounted"]);
      await page.getByRole("button", { name: "Unmount" }).click();
      await expect.poll(() => focus(page)).toBe("Mount");
    });

    test("opens by its id, and a link in it closes it", async () => {
      const page = await open("/dialogs");
      await page.getByRole("button", { name: "By id" }).click();
      await page.getByRole("button", { name: "Yes" }).click();
      await expect.poll(() => said(page)).toEqual(['by id: "yes"']);
      await page.getByRole("button", { name: "By id" }).click();
      await page.getByRole("link", { name: "Elsewhere" }).click();
      await expect.poll(() => said(page)).toEqual(['by id: ""']);
      expect(await title(page)).toEqual([]);
    });
  });

  describe("a dialog that React changes", () => {
    const open_ = (page: Page) => page.locator("dialog:modal h2").allInnerTexts();

    test("starts afresh for the next thing", async () => {
      const page = await open("/moved");
      await page.getByRole("button", { name: "Rename Ann" }).click();
      await page.getByRole("textbox", { name: "Name" }).fill("typed for Ann");
      await page.keyboard.press("Escape");
      await expect.poll(() => said(page)).toEqual(["closed Ann"]);
      await page.getByRole("button", { name: "Rename Bo" }).click();
      // The last one may still be on its way out.
      const field = page.locator("dialog:modal").getByRole("textbox", { name: "Name" });
      expect(await field.inputValue()).toBe("Bo");
    });

    test("rolls up with what it said, and is empty after that", async () => {
      const page = await open("/gone");
      // Past the first colors of the page, which are drawn without a fade.
      await page.waitForTimeout(350);
      await page.getByRole("button", { name: "Ask" }).click();
      await page.getByRole("textbox").fill("old");
      const dialog = page.locator("dialog");
      const says = () =>
        dialog.evaluate((e) => [
          e.querySelector("h2")!.textContent,
          e.querySelector(".fp-dialog-actions")?.textContent,
        ]);
      const pause = () =>
        dialog.evaluate((e) => {
          for (const a of e.getAnimations()) a.pause();
        });
      const asked = ["Delete ember.toml?", "Keep ember.toml"];
      expect(await says()).toEqual(asked);
      await page.evaluate(() => {
        // Held still in the moment it closes, so that a slow test sees it too.
        const dialog = document.querySelector("dialog")!;
        dialog.addEventListener("transitionrun", () => {
          if (!dialog.open) for (const a of dialog.getAnimations()) a.pause();
        });
      });
      await page.keyboard.press("Escape");
      await expect.poll(() => dialog.evaluate((e) => (e as HTMLDialogElement).open)).toBe(false);
      await pause();
      await page.waitForTimeout(200);
      expect(await says()).toEqual(asked);
      // One that opens again on the way out starts afresh.
      await page.getByRole("button", { name: "Ask" }).click();
      expect(await page.getByRole("textbox").inputValue()).toBe("");
      await dialog.evaluate((e) => {
        for (const a of e.getAnimations()) a.finish();
      });
      await page.keyboard.press("Escape");
      await pause();
      await dialog.evaluate((e) => {
        for (const a of e.getAnimations()) a.finish();
      });
      await expect.poll(() => dialog.locator(".fp-dialog-body").count()).toBe(0);
    });

    test("stays open over the page when it is moved", async () => {
      const page = await open("/moved");
      await page.getByRole("button", { name: "Rename Bo" }).click();
      await page.getByRole("button", { name: "Move" }).click();
      await expect.poll(() => open_(page)).toEqual(["Rename Bo"]);
      expect(await said(page)).toEqual([]);
      await page.keyboard.press("Escape");
      await expect.poll(() => said(page)).toEqual(["closed Bo"]);
    });

    test("leaves the next page alone, and is there again after it", async () => {
      const page = await open("/moved");
      await page.getByRole("button", { name: "Rename Bo" }).click();
      await page.getByRole("button", { name: "Leave" }).click();
      await page.getByRole("button", { name: "Come back" }).click();
      await expect.poll(() => open_(page)).toEqual(["Rename Bo"]);
      expect(await said(page)).toEqual([]);
    });

    test("comes back when what it waited for has loaded", async () => {
      const page = await open("/moved");
      await page.getByRole("button", { name: "Open" }).click();
      await page.getByRole("button", { name: "Load" }).click();
      await page.getByText("It has come.").waitFor();
      expect(await open_(page)).toEqual(["Waiting"]);
    });

    test("doesn't go back when a link in it goes on", async () => {
      const page = await open("/moved");
      await page.getByRole("button", { name: "Photo" }).click();
      await page.getByRole("link", { name: "The first one" }).click();
      await expect.poll(() => open_(page)).toEqual([]);
      expect(await said(page)).toEqual([]);
      expect(new URL(page.url()).pathname).toBe("/one");
    });

    test("still sends the form when its button closes it", async () => {
      const page = await open("/moved");
      await page.getByRole("button", { name: "Rename Bo" }).click();
      await page.getByLabel("Again").fill("Bea");
      await page.getByRole("button", { name: "Save and close" }).click();
      await expect
        .poll(async () => (await page.evaluate(() => globalThis.said)).toSorted())
        .toEqual(["closed Bo", "saved Bea", "sent"]);
      expect(await open_(page)).toEqual([]);
      await expect.poll(() => page.getByLabel("Again").count()).toBe(0);
    });
  });

  test("a reset gives the page's own state to every control", async () => {
    const page = await open("/reset");
    const form = () =>
      page.locator("form").evaluate((f: HTMLFormElement) => Object.fromEntries(new FormData(f)));
    expect(await form()).toEqual({ select: "s", segment: "s" });
    await page.getByLabel("Select").selectOption("m");
    await page.getByRole("radio", { name: "l" }).first().click();
    await page.getByRole("radio", { name: "m" }).last().click();
    await page.getByLabel("Check").click();
    await page.getByLabel("Flip").click();
    expect(await form()).toEqual({
      select: "m",
      segment: "l",
      radio: "m",
      check: "on",
      flip: "on",
    });
    await page.getByRole("button", { name: "Reset" }).click();
    await expect.poll(form).toEqual({ select: "s", segment: "s", radio: "s" });
    // A page's own ref is told when the box comes, and not each time it is drawn. Twice, in strict mode.
    expect(await said(page)).toEqual(["refs: 2"]);

    const some = page.getByLabel("All of them");
    await some.click();
    await expect.poll(() => said(page)).toEqual(["asked"]);
    await expect.poll(() => some.evaluate((e: HTMLInputElement) => e.indeterminate)).toBe(true);

    await page.getByLabel("Volume").fill("60");
    expect(await page.locator("output").innerText()).toBe("60%");
    await page.getByLabel("Quality").focus();
    await page.getByLabel("Quality").selectOption("l");
    await expect
      .poll(() => page.getByLabel("Quality").evaluate((e) => e === document.activeElement))
      .toBe(true);
  });

  test("a select keeps a choice, whatever its default and its options become", async () => {
    const page = await open("/saved");
    const select = page.getByLabel("Quality");
    const press = (name: string) => page.getByRole("button", { name, exact: true }).click();
    // The default isn't there, so it starts at the first, as the browser does.
    expect(await select.inputValue()).toBe("draft");
    await press("Draw again");
    expect(await select.inputValue()).toBe("draft");
    // Untouched, it follows a new default. Without one it is at the first again.
    await press("Fine");
    expect(await select.inputValue()).toBe("fine");
    await press("None");
    expect(await select.inputValue()).toBe("draft");
    await select.selectOption("fine");
    await press("Other options");
    await press("Draw again");
    expect(await select.inputValue()).toBe("fine");
  });

  test("a menu closes when an item is chosen, and the focus comes back to its button", async () => {
    const page = await open("/menus");
    const menu = page.locator(".fp-menu:popover-open");
    await page.getByRole("button", { name: "Actions" }).click();
    // A forced click doesn't wait for the menu to unroll.
    await settle(page);
    await page.getByRole("button", { name: "Delete" }).click({ force: true });
    expect(await menu.count()).toBe(1);
    await page.getByRole("link", { name: "Log" }).click();
    expect(await menu.count()).toBe(0);
    await page.getByRole("button", { name: "Actions" }).click();
    await page.getByRole("button", { name: "Rename" }).click();
    expect(await menu.count()).toBe(0);
    expect(await focus(page)).toBe("to");
    await page.keyboard.press("Escape");
    await expect.poll(() => focus(page)).toBe("Actions");
  });

  test("choices stay on what state says, also after the form of an action is sent", async () => {
    const page = await open("/held");
    const form = () =>
      page.locator("form").evaluate((f: HTMLFormElement) => Object.fromEntries(new FormData(f)));
    await page.getByLabel("Select").selectOption("m");
    await page.getByRole("radio", { name: "l" }).first().click();
    await page.getByRole("radio", { name: "m" }).last().click();
    await page.getByLabel("Slider").fill("60");
    const code = page.getByRole("textbox", { name: "Accent", exact: true });
    const swatch = page.getByLabel("Pick Accent");
    await code.fill("#abc");
    expect(await swatch.inputValue()).toBe("#aabbcc");
    await code.blur();
    expect(await code.inputValue()).toBe("#AABBCC");
    await swatch.fill("#3aa99f");
    await page.getByLabel("Check").click();
    await page.getByLabel("Flip").click();
    const kept = { select: "m", segment: "l", radio: "m", slider: "60" };
    const all = { ...kept, color: "#3AA99F", check: "on", flip: "on" };
    expect(await form()).toEqual(all);
    expect(await page.locator("output").innerText()).toBe("60%");
    for (const name of ["Send", "Send", "Reset"]) {
      await page.getByRole("button", { name }).click();
      if (name === "Send") await expect.poll(() => said(page)).toEqual([JSON.stringify(all)]);
      await expect.poll(form).toEqual(all);
      expect(await swatch.inputValue()).toBe("#3aa99f");
    }
  });

  test("a form that comes back with an error keeps what was typed, and says where it is", async () => {
    const page = await open("/free");
    await page.getByLabel("Text").fill("typed");
    await page.getByLabel("Long").fill("typed too");
    await page.getByLabel("Select").selectOption("l");
    await page.getByRole("radio", { name: "m" }).click();
    await page.getByRole("button", { name: "Send" }).click();
    const text = page.getByLabel("Text");
    await expect.poll(() => text.getAttribute("aria-invalid")).toBe("true");
    expect(await text.inputValue()).toBe("typed");
    expect(await page.getByLabel("Long").inputValue()).toBe("typed too");
    expect(await page.getByLabel("Select").inputValue()).toBe("l");
    expect(await page.getByRole("radio", { name: "m" }).isChecked()).toBe(true);
    for (const [label, words] of [
      ["Text", ["Too short.", "A few words."]],
      ["Color", ["Too short.", "Any."]],
    ] as const)
      expect(
        await page.getByLabel(label).evaluate((e) =>
          e
            .getAttribute("aria-describedby")
            ?.split(" ")
            .map((id) => document.getElementById(id)?.textContent),
        ),
      ).toEqual(words);
  });

  test("a search in state draws what matches, and clears by key and by button", async () => {
    const page = await open("/search");
    const field = page.getByRole("searchbox", { name: "Search parts" });
    const rows = () => page.locator("#held .fp-list-name").allInnerTexts();
    await page.keyboard.press("/");
    await page.keyboard.type("CLIP ca");
    expect(await rows()).toEqual(["Cable clip"]);
    expect(await page.getByRole("status").first().innerText()).toBe("1 of 4");
    await page.keyboard.type("x");
    expect(await page.locator("[data-fp-filter-none]").innerText()).toContain("match “CLIP cax”.");
    await page.keyboard.press("Escape");
    expect((await rows()).length).toBe(4);
    await field.fill("comb");
    await page.getByRole("button", { name: "Clear" }).first().click();
    expect(await field.inputValue()).toBe("");
    expect(await focus(page)).toBe("search");

    const own = page.getByRole("searchbox", { name: "Search notes" });
    await own.fill("a");
    expect(await page.getByText("Nothing here.").count()).toBe(1);
    await own.fill("x");
    expect(await page.getByText("No notes match “x”.").count()).toBe(1);
  });

  test("React hears what the scripts change, also where the page stops the clicks", async () => {
    const page = await open("/heard");
    const shown = () => page.locator("#clips > li:visible .fp-list-name").allInnerTexts();
    await page.getByRole("searchbox").fill("foot");
    // The page hides it itself, so a search doesn't bring it back.
    expect(await shown()).toEqual([]);
    await page.getByRole("button", { name: "Clear", exact: true }).click();
    expect(await said(page)).toEqual(['search "foot"', 'search ""']);
    expect((await shown()).length).toBe(3);
    await page.getByRole("link", { name: "Expand" }).click();
    await enlarged(page);
    await page.keyboard.press("ArrowRight");
    expect(await said(page)).toEqual(["picture Side"]);
    await page.keyboard.press("Escape");
    await page.getByLabel("Pick Accent").fill("#3aa99f");
    expect(await said(page)).toEqual(["color #3AA99F"]);
    await page.getByRole("textbox", { name: "Accent", exact: true }).fill("abc");
    await page.keyboard.press("Tab");
    // Once as it was typed, and once as it will be sent.
    expect(await said(page)).toEqual(["color abc", "color #AABBCC"]);
  });

  test("galleries keep their own choice when React draws them again", async () => {
    const page = await open("/pictures");
    const shown = async () => {
      await settle(page);
      return page
        .locator(".fp-gallery-picture > img:visible")
        .evaluateAll((all: HTMLImageElement[]) => all.map((img) => img.alt));
    };
    // Their first picture is in a component of the page.
    expect(await shown()).toEqual(["Front", "Front", "Day front", "Front"]);
    expect(await page.locator("#mixed input:checked").getAttribute("value")).toBe("Front");
    await page.locator("#one").getByRole("radio", { name: "Side" }).click();
    await page.locator("#two").getByRole("radio", { name: "Side" }).click();
    await page.getByText("Night", { exact: true }).click();
    await page.getByRole("radio", { name: "Night side" }).click();
    await page.getByRole("button", { name: "Drawn 0" }).click();
    await page.getByRole("radio", { name: "Night back" }).waitFor();
    expect(await shown()).toEqual(["Side", "Side", "Night side", "Front"]);
    await page.getByRole("radio", { name: "Night back" }).click();
    await page.getByText("Day", { exact: true }).click();
    expect(await shown()).toEqual(["Side", "Side", "Day front", "Front"]);
  });

  test("a gallery keeps a picture on show when its list changes", async () => {
    const page = await open("/changing");
    const shown = async (id: string) => {
      await settle(page);
      return page
        .locator(`#${id} .fp-gallery-picture > img:visible`)
        .evaluateAll((all: HTMLImageElement[]) => all.map((img) => img.alt));
    };
    const checked = (id: string) =>
      page
        .locator(`#${id} input:checked`)
        .evaluateAll((all: HTMLInputElement[]) => all.map((radio) => radio.value));
    await page.getByRole("radio", { name: "B", exact: true }).click();
    await page.getByRole("button", { name: "Add in front" }).click();
    await page.getByRole("radio", { name: "Z" }).waitFor();
    expect(await shown("items")).toEqual(["B"]);
    await page.getByRole("button", { name: "Take B away" }).click();
    await expect.poll(() => shown("items")).toEqual(["Z"]);
    expect(await checked("items")).toEqual(["Z"]);

    await page.getByRole("button", { name: "Take a set away" }).click();
    await expect.poll(() => shown("sets")).toEqual(["Night front"]);
    expect(await checked("sets")).toEqual(["Night", "Night front", "Dusk front"]);
  });

  test("tabs in state open by click, by key and by state", async () => {
    const page = await open("/tabs");
    const at = async () => [
      await page.getByRole("tab", { selected: true }).innerText(),
      await page.locator("[role=tabpanel]:visible").innerText(),
    ];
    expect(await at()).toEqual(["npm", "Use npm."]);
    await page.getByRole("tab", { name: "pnpm" }).click();
    await expect.poll(at).toEqual(["pnpm", "Use pnpm."]);
    await page.keyboard.press("ArrowRight");
    await expect.poll(at).toEqual(["yarn", "Use yarn."]);
    await page.keyboard.press("Home");
    await expect.poll(at).toEqual(["npm", "Use npm."]);
    expect(await focus(page)).toBe("npm");
    await page.getByRole("button", { name: "Yarn, please" }).click();
    await expect.poll(at).toEqual(["yarn", "Use yarn."]);
  });

  test("React takes over a part that the scripts have changed already", async () => {
    const { cases } = await import("./react/cases.tsx");
    const { createElement, StrictMode } = await import("react");
    const Late = cases["/late"];
    const html = Late ? renderToString(createElement(StrictMode, null, createElement(Late))) : "";
    const page = await open("/late", html);
    const errors: string[] = [];
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    const shown = () => page.locator("#late > li:visible .fp-list-name").allInnerTexts();
    await expect.poll(shown).toEqual(["Bag comb"]);
    await page.getByLabel("Infill").fill("80");
    await page.getByRole("tab", { name: "b" }).click();
    await page.getByRole("radio", { name: "Side" }).click();
    await page.getByRole("link", { name: "Expand" }).click();
    await page.evaluate(() => (window as unknown as { hydrate(): void }).hydrate());
    await page.waitForTimeout(300);
    expect(await page.locator("dialog[open]").count()).toBe(1);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Drawn 0" }).click();
    await page.getByRole("button", { name: "Drawn 1" }).waitFor();
    expect(await said(page)).toEqual([]);
    expect(errors).toEqual([]);
    expect(await shown()).toEqual(["Bag comb"]);
    expect(await page.locator("output").innerText()).toBe("80%");
    expect(await page.locator("[role=tabpanel]:visible").innerText()).toContain("Panel b");
    expect(await page.getByRole("radio", { name: "Side" }).isChecked()).toBe(true);
    expect(await page.locator(".fp-gallery-picture > img:visible").getAttribute("alt")).toBe(
      "Side",
    );
  });
});
