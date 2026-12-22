// Photograph a library's slice sheet: its scene, title plate, and label.
// Usage: node slice_art.mjs <site url> <library> <out folder>
import { chromium } from "@playwright/test";

const REGIONS = ["scene", "plate", "label"];
const [siteUrl, library, outFolder] = process.argv.slice(2);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
await page.goto(`${siteUrl}/mockups/${library}/slice`, { waitUntil: "networkidle" });
await page.addStyleTag({ content: "nextjs-portal { display: none !important; } html, body { background: transparent !important; }" });
for (const region of REGIONS) {
  await page.locator(`[data-slice="${region}"]`).screenshot({ path: `${outFolder}/${library}-${region}.png`, omitBackground: true });
}
await browser.close();
