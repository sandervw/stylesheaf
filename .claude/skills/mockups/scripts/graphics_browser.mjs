// The graphics-card browser that the photo scripts share.
import { chromium } from "@playwright/test";

/** The name of what draws the page; software drawing hides mask seams. */
function rendererName() {
  const context = document.createElement("canvas").getContext("webgl");
  const names = context?.getExtension("WEBGL_debug_renderer_info");
  return names ? context.getParameter(names.UNMASKED_RENDERER_WEBGL) : "software";
}

/** A browser drawing on the graphics card; throws when there is none. */
export async function launchOnGraphics() {
  const browser = await chromium.launch({ channel: "chromium", args: ["--enable-gpu", "--ignore-gpu-blocklist"] });
  const blankPage = await browser.newPage();
  const renderer = await blankPage.evaluate(rendererName);
  await blankPage.close();
  if (/software|swiftshader|llvmpipe|basic render/i.test(renderer)) {
    await browser.close();
    throw new Error(`No graphics card in use: ${renderer}`);
  }
  return browser;
}

/** Open an address with Next's development badge hidden. */
export async function openClean(page, url) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
}
