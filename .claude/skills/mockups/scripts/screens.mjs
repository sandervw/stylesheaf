// Screenshot a page region on the graphics card at six device scales.
// Usage: node screens.mjs <url> <region selector> <component selector> <out folder>
import { writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const SCALES = [1, 1.1, 1.25, 1.5, 1.75, 2];
const [url, regionSelector, componentSelector, outFolder] = process.argv.slice(2);

/** Each visible component's box, relative to the region. */
function componentBoxes([regionSelector, componentSelector]) {
  const region = document.querySelector(regionSelector).getBoundingClientRect();
  return [...document.querySelectorAll(componentSelector)]
    .map((element) => [element, element.getBoundingClientRect()])
    .filter(([, box]) => box.width > 0)
    .map(([element, box]) => ({
      name: element.dataset.slot ?? element.tagName.toLowerCase(),
      left: box.left - region.left,
      top: box.top - region.top,
      right: box.right - region.left,
      bottom: box.bottom - region.top,
    }));
}

/** The name of what draws the page; software drawing hides mask seams. */
function rendererName() {
  const context = document.createElement("canvas").getContext("webgl");
  const names = context?.getExtension("WEBGL_debug_renderer_info");
  return names ? context.getParameter(names.UNMASKED_RENDERER_WEBGL) : "software";
}

/** Screenshot the region at each scale in turn, and save its boxes. */
async function takeScreens(scales) {
  for (const scale of scales) {
    const page = await browser.newPage({ viewport: { width: 1024, height: 800 }, deviceScaleFactor: scale });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    await page.locator(regionSelector).screenshot({ path: `${outFolder}/screen-${scale}.png` });
    const boxes = await page.evaluate(componentBoxes, [regionSelector, componentSelector]);
    writeFileSync(`${outFolder}/boxes-${scale}.json`, JSON.stringify(boxes));
    await page.close();
  }
}

const browser = await chromium.launch({ channel: "chromium", args: ["--enable-gpu", "--ignore-gpu-blocklist"] });
const blankPage = await browser.newPage();
const renderer = await blankPage.evaluate(rendererName);
if (/software|swiftshader|llvmpipe|basic render/i.test(renderer)) throw new Error(`No graphics card in use: ${renderer}`);
await Promise.all([takeScreens(SCALES.slice(0, 2)), takeScreens(SCALES.slice(2, 4)), takeScreens(SCALES.slice(4))]);
await browser.close();
