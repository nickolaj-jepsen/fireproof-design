/** Takes the pictures of the templates that the site shows, from the built site. Run it after a change in how they look. */
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { extname, join } from "node:path";
import { chromium } from "playwright-core";
import sharp from "sharp";

const DIST = join(import.meta.dirname, "../dist");
const OUT = join(import.meta.dirname, "../public/shots");
const BASE = "/fireproof-design";
const TYPES: Record<string, string> = {
  ".css": "text/css",
  ".html": "text/html",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const server = createServer((request, response) => {
  const path = decodeURIComponent((request.url ?? "").split("?")[0] ?? "").replace(BASE, "");
  const file = join(DIST, path.endsWith("/") ? `${path}index.html` : path);
  if (!file.startsWith(DIST) || !existsSync(file)) return void response.writeHead(404).end();
  const body = readFileSync(file);
  response
    .writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" })
    // Each page starts without a cache here, and a font that comes late would be left out of the picture.
    .end(
      extname(file) === ".css"
        ? body.toString().replaceAll(/font-display:\s*optional/g, "font-display:block")
        : body,
    );
});
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const { port } = server.address() as { port: number };

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  // As in packages/design/scripts/chromium.ts: no frames come from an X server whose screen is off.
  env: { ...process.env, DISPLAY: undefined },
});
const slugs = readdirSync(join(DIST, "templates"), { withFileTypes: true }).filter((f) =>
  f.isDirectory(),
);
for (const colorScheme of ["light", "dark"] as const) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, colorScheme });
  for (const { name } of slugs) {
    await page.goto(`http://127.0.0.1:${port}${BASE}/templates/${name}/page/`, {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    await sharp(await page.screenshot())
      .webp({ quality: 82 })
      .toFile(join(OUT, `${name}-${colorScheme}.webp`));
  }
}
await browser.close();
server.close();
console.log(`${slugs.length * 2} pictures in public/shots`);
