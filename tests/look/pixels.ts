import type { Page } from "@playwright/test";

/** An area of the page, in page pixels. */
export interface Area {
  x: number;
  y: number;
  width: number;
  height: number;
}

type Colour = [red: number, green: number, blue: number];

/** Every pixel's colour in one area of the page. */
export async function readPixels(page: Page, area: Area): Promise<Colour[]> {
  const picture = (await page.screenshot({ clip: area })).toString("base64");
  const data = await page.evaluate(async (encoded) => {
    const bytes = Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0));
    const image = await createImageBitmap(new Blob([bytes]));
    const context = new OffscreenCanvas(image.width, image.height).getContext("2d")!;
    context.drawImage(image, 0, 0);
    return [...context.getImageData(0, 0, image.width, image.height).data];
  }, picture);
  return Array.from({ length: data.length / 4 }, (_, place) => data.slice(place * 4, place * 4 + 3) as Colour);
}

/** Whether a colour reads as red, never pink or orange. */
export function isRed([red, green, blue]: Colour): boolean {
  return red - Math.max(green, blue) > 50 && Math.abs(green - blue) < (red - Math.min(green, blue)) / 3;
}

/** Whether a colour reads as green. */
export function isGreen([red, green, blue]: Colour): boolean {
  return green - Math.max(red, blue) > 40;
}

/** The percentage of pixels that pass. */
export function shareOf(pixels: Colour[], passes: (colour: Colour, place: number) => boolean): number {
  return (pixels.filter(passes).length * 100) / pixels.length;
}
