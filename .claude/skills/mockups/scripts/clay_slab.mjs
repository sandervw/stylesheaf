// Photograph a slab of Indiecraft's white clay whose edges and middle repeat.
// Usage: node clay_slab.mjs <site url> <out.webp>
import { writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";

/** The clay texture's own width, so everything repeats together. */
const REPEAT = 420;
const CORNER = 60;
const MARGIN = 24;
const SIZE = REPEAT + 2 * CORNER;
const [siteUrl, outFile] = process.argv.slice(2);

/** The big slab's filter, with noise that repeats. */
function repeatingFilter(filter, repeat) {
  const [, head, markup] = filter.match(/^url\("([^,]*,)(.*)#c"\)$/);
  const tiled = decodeURIComponent(markup).replace(
    /<feTurbulence ([^>]*?)( result='n')?\/>/g,
    `<feTurbulence x='0' y='0' width='${repeat}' height='${repeat}' stitchTiles='stitch' $1/><feTile$2/>`,
  );
  return `url("${head}${encodeURIComponent(tiled)}#c")`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 800 } });
await page.goto(`${siteUrl}/indiecraft`, { waitUntil: "networkidle" });
const filter = await page.locator(".ic-lump.ic-white > .ic-skin-lg").first().evaluate((skin) => getComputedStyle(skin).filter);
const texture = await page.locator(".ic-skin-lg").first().evaluate((skin) => getComputedStyle(skin).backgroundImage);
const colour = await page.locator(".ic-skin-lg").first().evaluate((skin) => getComputedStyle(skin).backgroundColor);

const studio = await browser.newPage({ deviceScaleFactor: 2 });
await studio.setContent(`<div id="shot" style="width:${SIZE}px;padding:${MARGIN}px"><div id="slab" style="height:${SIZE}px;border-radius:40px"></div></div>`);
await studio.locator("#slab").evaluate((slab, style) => Object.assign(slab.style, style), {
  background: `${texture} 0 0 / ${REPEAT}px ${colour}`,
  backgroundBlendMode: "hard-light",
  filter: repeatingFilter(filter, REPEAT),
});
const picture = await studio.locator("#shot").screenshot({ omitBackground: true });
const packed = await studio.evaluate(async (source) => {
  const image = new Image();
  image.src = source;
  await image.decode();
  const canvas = Object.assign(document.createElement("canvas"), { width: image.width, height: image.height });
  canvas.getContext("2d").drawImage(image, 0, 0);
  return canvas.toDataURL("image/webp", 0.72);
}, `data:image/png;base64,${picture.toString("base64")}`);
writeFileSync(outFile, Buffer.from(packed.split(",")[1], "base64"));
await browser.close();
