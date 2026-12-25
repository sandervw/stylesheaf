// Photograph every component's states, enlarged beside the picked image's own piece.
// Usage: node look_photos.mjs <site url> <library> <picked image> <out folder>
// pieces.json, beside the image, holds each left, top, width, and height.
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { libraryBySlug } from "../../../../core/catalog/index.ts";
import { OPENERS } from "../../../../tests/look/openers.ts";
import { launchOnGraphics, openClean } from "./graphics_browser.mjs";

const [site, slug, picture, folder] = process.argv.slice(2);
const library = libraryBySlug(slug);
const CONTROLS = "button, input, textarea, a, [role=checkbox], [role=combobox], [role=tab]";
const BATCH = 4;
// Room for focus rings and shadows, in pixels.
const MARGIN = 24;
const ENLARGED = 2.5;
// Widest photo and photos per sheet, before a reader shrinks them.
const COLUMN = 1080;
const PER_SHEET = 3;

/** Stop unless the page and its links pass their tests. */
function requireMatchingPage() {
  const command = `pnpm exec playwright test --config tests/look/playwright.config.ts page-match link-marks --grep "${library.name} "`;
  const { status } = spawnSync(command, { shell: true, stdio: "inherit", env: { ...process.env, BASE_URL: site } });
  if (status !== 0) throw new Error("No photos: the page or its links failed.");
}

/** Each state's name and how to reach it, in order. */
async function statesOf(page, section) {
  const control = section.locator(CONTROLS).first();
  const states = [["at rest", async () => {}]];
  if ((await control.count()) === 0) return states;
  /** Leave the control, then come back to it by keyboard. */
  async function focusByKeyboard() {
    await page.mouse.move(0, 0);
    await page.mouse.up();
    await control.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
  }
  return [...states, ["hovered", () => control.hover()], ["pressed", () => page.mouse.down()], ["focused by keyboard", focusByKeyboard]];
}

/** One box around pieces, with a margin, inside the window. */
async function roomyBox(page, pieces) {
  const boxes = (await Promise.all(pieces.map((piece) => piece.boundingBox()))).filter(Boolean);
  const { width, height } = page.viewportSize();
  const left = Math.max(0, Math.min(...boxes.map((box) => box.x)) - MARGIN);
  const top = Math.max(0, Math.min(...boxes.map((box) => box.y)) - MARGIN);
  const right = Math.min(width, Math.max(...boxes.map((box) => box.x + box.width)) + MARGIN);
  const bottom = Math.min(height, Math.max(...boxes.map((box) => box.y + box.height)) + MARGIN);
  return { x: left, y: top, width: right - left, height: bottom - top };
}

/** Every state of one component, enlarged. */
async function photosOf(name) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: ENLARGED });
  await openClean(page, `${site}/mockups/${slug}`);
  const section = page.locator(`#components > #${name}`);
  await section.evaluate((element) => element.scrollIntoView({ block: "center" }));
  const photos = [];
  for (const [state, reach] of await statesOf(page, section)) {
    await reach();
    await page.waitForTimeout(500);
    photos.push([state, await page.screenshot({ clip: await roomyBox(page, await section.locator(":scope > *, :scope > * > *").all()) })]);
  }
  if (OPENERS[name]) {
    for (const [state, height, block] of [["open", 900, "center"], ["open with no room above", 420, "start"]]) {
      await page.setViewportSize({ width: 1280, height });
      await openClean(page, `${site}/mockups/${slug}`);
      const control = section.locator(CONTROLS).first();
      await control.evaluate((element, place) => element.scrollIntoView({ block: place }), block);
      await OPENERS[name](section);
      await page.waitForTimeout(800);
      photos.push([state, await page.screenshot({ clip: await roomyBox(page, [control, page.locator(`[data-slot="${name}-content"]`)]) })]);
    }
  }
  await page.close();
  return photos;
}

/** The same piece in the picked image, enlarged. */
function pickedPiece(name) {
  if (!pieces[name]) return "";
  const [left, top, width, height] = pieces[name];
  const zoom = Math.min(COLUMN / width, 3);
  return `<figure><figcaption>${name}, IN THE PICKED IMAGE</figcaption><div style="width:${width * zoom}px;height:${height * zoom}px;background:url(${picked}) ${-left * zoom}px ${-top * zoom}px / ${pictureWidth * zoom}px"></div></figure>`;
}

/** A picture's own width, in pixels. */
async function widthOf(url) {
  const page = await browser.newPage();
  const width = await page.evaluate(async (source) => {
    const image = new Image();
    image.src = source;
    await image.decode();
    return image.naturalWidth;
  }, url);
  await page.close();
  return width;
}

/** Sheets of one component, few enough states each to stay large. */
async function layOut(name) {
  const figures = (await photosOf(name)).map(([state, photo]) => `<figure><figcaption>${name}, ${state}</figcaption><img src="data:image/png;base64,${photo.toString("base64")}"></figure>`);
  const sheet = await browser.newPage({ viewport: { width: COLUMN * 2 + 40, height: 400 } });
  for (let first = 0; first < figures.length; first += PER_SHEET) {
    const shown = pickedPiece(name) + figures.slice(first, first + PER_SHEET).join("");
    await sheet.setContent(`<style>body{display:flex;flex-wrap:wrap;align-items:start;gap:12px;font:26px sans-serif}figure{margin:0}img{max-width:${COLUMN}px}</style>${shown}`);
    await sheet.screenshot({ path: `${folder}/${name}-${first / PER_SHEET + 1}.png`, fullPage: true });
  }
  await sheet.close();
}

requireMatchingPage();
mkdirSync(folder, { recursive: true });
const pieces = JSON.parse(readFileSync(join(dirname(picture), "pieces.json"), "utf8"));
const picked = `data:image/jpeg;base64,${readFileSync(picture).toString("base64")}`;
const browser = await launchOnGraphics();
const pictureWidth = await widthOf(picked);
const names = library.components.map(({ name }) => name);
for (let first = 0; first < names.length; first += BATCH) await Promise.all(names.slice(first, first + BATCH).map(layOut));
await browser.close();
console.log(`${names.length} components in ${folder}`);
