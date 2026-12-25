import { expect, type Locator, test } from "@playwright/test";
import { allLibraries } from "../../core/catalog/index.ts";
import { type Area, isGreen, isRed, readPixels, shareOf } from "./pixels.ts";

/** Each library's signed-off underline colour. */
const UNDERLINE = { "mission-school": isRed, proof: isRed, indiecraft: isGreen };
/** Room below the words for the underline, in pixels. */
const BELOW = 14;
/** How much of its underline a link must keep in every state. */
const KEPT = 0.75;
/** The most of a neighbouring letter that may change, in percent. */
const TOUCHED = 12;

/** The link's own area and the letters on each side of it. */
async function placesAround(link: Locator): Promise<{ whole: Area; letters: Area[] }> {
  return link.evaluate((element, below) => {
    const words = document.createRange();
    words.selectNodeContents(element);
    const { x, y, width, height } = words.getBoundingClientRect();
    const letters = [element.previousSibling, element.nextSibling].flatMap((text, side) => {
      const letter = side === 0 ? text?.textContent?.trimEnd().length : 1;
      if (text?.nodeType !== Node.TEXT_NODE || !letter) return [];
      const range = document.createRange();
      range.setStart(text, letter - 1);
      range.setEnd(text, letter);
      const box = range.getBoundingClientRect();
      return [{ x: box.x, y: box.y, width: box.width, height: box.height }];
    });
    return { whole: { x, y, width, height: height + below }, letters };
  }, BELOW);
}

/** Where each link's words stand on the page, to the nearest pixel. */
async function wordPlaces(links: Locator): Promise<number[][]> {
  return links.evaluateAll((elements) =>
    elements.map((element) => {
      const words = document.createRange();
      words.selectNodeContents(element);
      const { x, y } = words.getBoundingClientRect();
      return [Math.round(x + scrollX), Math.round(y + scrollY)];
    }),
  );
}

for (const library of allLibraries()) {
  test(`${library.name} links keep their underline and leave the next letters alone`, async ({ page }) => {
    const isUnderline = UNDERLINE[library.slug as keyof typeof UNDERLINE];
    expect(isUnderline, "Name this library's underline colour").toBeDefined();
    await page.goto(`/mockups/${library.slug}`, { waitUntil: "networkidle" });
    const link = page.locator("#components > #alert a").first();
    await link.evaluate((element) => element.scrollIntoView({ block: "center" }));
    const { whole, letters } = await placesAround(link);
    expect(letters).toHaveLength(2);
    // Focus and hover marks draw themselves in.
    const settle = () => page.waitForTimeout(700);
    await settle();
    const underline = shareOf(await readPixels(page, whole), isUnderline);
    const before = await Promise.all(letters.map((letter) => readPixels(page, letter)));
    expect(underline).toBeGreaterThan(2);

    await page.keyboard.press("Shift");
    await link.focus();
    await settle();
    expect.soft(shareOf(await readPixels(page, whole), isUnderline), "focused underline").toBeGreaterThan(underline * KEPT);
    for (const [side, letter] of letters.entries()) {
      const touched = shareOf(await readPixels(page, letter), (colour, place) => colour.some((part, channel) => Math.abs(part - before[side][place][channel]) > 40));
      expect.soft(touched, side === 0 ? "letter before" : "letter after").toBeLessThan(TOUCHED);
    }
    await link.blur();
    await link.hover();
    await settle();
    expect.soft(shareOf(await readPixels(page, whole), isUnderline), "hovered underline").toBeGreaterThan(underline * KEPT);
  });

  test(`${library.name} menu links never move the page`, async ({ page }) => {
    await page.goto(`/${library.slug}`, { waitUntil: "networkidle" });
    const links = page.locator("nav a:visible");
    const rest = await wordPlaces(links);
    expect(rest.length).toBeGreaterThan(5);
    for (const link of [...(await links.all()).slice(0, 5), links.last()]) {
      const name = await link.innerText();
      await link.hover();
      expect.soft(await wordPlaces(links), `hovering ${name}`).toEqual(rest);
      await page.mouse.move(0, 0);
      await page.keyboard.press("Shift");
      await link.focus();
      expect.soft(await wordPlaces(links), `focusing ${name}`).toEqual(rest);
      await link.blur();
    }
  });
}
