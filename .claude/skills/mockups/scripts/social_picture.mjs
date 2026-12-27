// Photograph the home page's split title for link previews.
// Usage: node social_picture.mjs <site url>
import { chromium } from "@playwright/test";

const [siteUrl] = process.argv.slice(2);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(siteUrl, { waitUntil: "networkidle" });
await page.addStyleTag({ content: "nav[aria-label=Site] > *, nextjs-portal { display: none !important; }" });
await page.screenshot({ path: "site/app/opengraph-image.jpg", quality: 90 });
await browser.close();
