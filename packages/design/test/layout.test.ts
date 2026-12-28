/** Where the parts of a page stand, and what they do in a narrow place, in a real browser. */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Browser, Page } from "playwright-core";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { CHROMIUM } from "../scripts/chromium.ts";
import { boxes, example, launch, openPage, settle } from "./browser.ts";

let browser: Browser;

const open = (body: string, options?: Parameters<typeof openPage>[2]): Promise<Page> =>
  openPage(browser, body, options);

describe.skipIf(!CHROMIUM)("layout in a browser", () => {
  beforeAll(async () => {
    browser = await launch();
  });
  afterAll(() => browser?.close());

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

  test("the masthead gives its space away for an app under it, and not for one inside a page", async () => {
    const bar = await example("masthead", "Name and links");
    const app = '<div class="fp-panels" data-surface="panels" data-fill></div>';
    const bottom = async (under: string) =>
      (await boxes(await open(`${bar}${under}`), ".fp-masthead"))[0]!.bottom;
    const usual = await bottom("<main></main>");
    expect(await bottom(app)).toBeLessThan(usual);
    expect(await bottom(`<div class="fp-page"><main>${app}</main></div>`)).toBe(usual);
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
});
