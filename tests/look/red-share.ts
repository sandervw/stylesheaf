import type { Locator } from "@playwright/test";

/** The percentage of a piece's pixels that read as red. */
export async function redShare(piece: Locator): Promise<number> {
  const picture = (await piece.screenshot()).toString("base64");
  return piece.page().evaluate(async (encoded) => {
    const bytes = Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0));
    const image = await createImageBitmap(new Blob([bytes]));
    const context = new OffscreenCanvas(image.width, image.height).getContext("2d")!;
    context.drawImage(image, 0, 0);
    const { data } = context.getImageData(0, 0, image.width, image.height);
    let reds = 0;
    for (let place = 0; place < data.length; place += 4) {
      const [red, green, blue] = data.slice(place, place + 3);
      const isStrong = red - Math.max(green, blue) > 50;
      // Pink leans blue and orange leans green.
      const isPure = Math.abs(green - blue) < (red - Math.min(green, blue)) / 3;
      if (isStrong && isPure) reds += 1;
    }
    return (reds * 400) / data.length;
  }, picture);
}
