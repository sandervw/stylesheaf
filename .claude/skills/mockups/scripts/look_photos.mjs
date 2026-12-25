// Photograph every component's states for the look review, once the page matches.
// Usage: node look_photos.mjs <site url> <library> <out folder>
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";
import { libraryBySlug } from "../../../../core/catalog/index.ts";
import { OPENERS } from "../../../../tests/look/openers.ts";

const [site, slug, folder] = process.argv.slice(2);
const library = libraryBySlug(slug);
const CONTROLS = "button, input, textarea, a, [role=checkbox], [role=combobox], [role=tab]";
const BATCH = 4;
// Room for focus rings and shadows, in pixels.
const MARGIN = 24;

/** Stop unless the page has the shared words and red errors. */
function requireMatchingPage() {
  const command = `pnpm exec playwright test --config tests/look/playwright.config.ts page-match --grep "${library.name} "`;
  const { status } = spawnSync(command, { shell: true, stdio: "inherit", env: { ...process.env, BASE_URL: site } });
  if (status !== 0) throw new Error("No photos: the page differs from the other libraries.");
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

/** The section's box, with a margin around it. */
async function roomyBox(section) {
  const box = await section.boundingBox();
  const left = Math.max(0, box.x - MARGIN);
  const top = Math.max(0, box.y - MARGIN);
  return { x: left, y: top, width: box.x + box.width + MARGIN - left, height: box.y + box.height + MARGIN - top };
}

/** One picture of a component in every state, labelled. */
async function photograph(name) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 });
  await page.goto(`${site}/mockups/${slug}`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
  const section = page.locator(`#components > #${name}`);
  await section.evaluate((element) => element.scrollIntoView({ block: "center" }));
  const shots = [];
  for (const [state, reach] of await statesOf(page, section)) {
    await reach();
    await page.waitForTimeout(500);
    shots.push([state, await page.screenshot({ clip: await roomyBox(section) })]);
  }
  if (OPENERS[name]) {
    for (const [state, height, block] of [["open", 900, "center"], ["open with no room above", 420, "start"]]) {
      await page.setViewportSize({ width: 1280, height });
      await page.reload({ waitUntil: "networkidle" });
      await section.locator(CONTROLS).first().evaluate((element, place) => element.scrollIntoView({ block: place }), block);
      await OPENERS[name](section);
      await page.waitForTimeout(800);
      shots.push([state, await page.screenshot()]);
    }
  }
  const figures = shots.map(([state, shot]) => `<figure><figcaption>${name}, ${state}</figcaption><img src="data:image/png;base64,${shot.toString("base64")}"></figure>`);
  const sheet = await browser.newPage({ viewport: { width: 1400, height: 800 } });
  await sheet.setContent(`<style>body{display:flex;flex-wrap:wrap;gap:12px;font:18px sans-serif}figure{margin:0}img{max-width:680px}</style>${figures.join("")}`);
  await sheet.screenshot({ path: `${folder}/${name}.png`, fullPage: true });
  await Promise.all([page.close(), sheet.close()]);
}

requireMatchingPage();
mkdirSync(folder, { recursive: true });
const browser = await chromium.launch({ channel: "chromium", args: ["--enable-gpu", "--ignore-gpu-blocklist"] });
const names = library.components.map(({ name }) => name);
for (let first = 0; first < names.length; first += BATCH) await Promise.all(names.slice(first, first + BATCH).map(photograph));
await browser.close();
console.log(`${names.length} pictures in ${folder}`);
