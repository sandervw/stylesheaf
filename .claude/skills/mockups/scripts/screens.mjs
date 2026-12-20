// Screenshot a page region at four device scales, with its components' boxes.
// Usage: node screens.mjs <url> <region selector> <component selector> <out folder>
import { writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const SCALES = [1, 1.25, 1.5, 2];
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

const browser = await chromium.launch();
for (const scale of SCALES) {
  const page = await browser.newPage({ viewport: { width: 1024, height: 800 }, deviceScaleFactor: scale });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
  await page.locator(regionSelector).screenshot({ path: `${outFolder}/screen-${scale}.png` });
  const boxes = await page.evaluate(componentBoxes, [regionSelector, componentSelector]);
  writeFileSync(`${outFolder}/boxes-${scale}.json`, JSON.stringify(boxes));
  await page.close();
}
await browser.close();
