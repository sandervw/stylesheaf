import { expect, type Locator, test } from "@playwright/test";
import { allLibraries, componentTitle } from "../../core/catalog/index.ts";
import { OPENERS } from "./openers.ts";
import { isRed, readPixels, shareOf } from "./pixels.ts";
import { expectedComponents, expectedContent, expectedDemo, expectedFrame, SHARED_DEMOS } from "./shared-page.ts";

/** How many more percent of an error must be red. */
const REDDER = 3;

/** The percentage of a piece that reads as red. */
async function redShare(piece: Locator): Promise<number> {
  await piece.scrollIntoViewIfNeeded();
  return shareOf(await readPixels(piece.page(), (await piece.boundingBox())!), isRed);
}

for (const library of allLibraries()) {
  test(`${library.name} page matches the other libraries`, async ({ page }) => {
    expect(library.components.map(({ name }) => name)).toEqual(expectedComponents(library));
    await page.goto(`/mockups/${library.slug}`);
    await expect.soft(page.getByRole("region", { name: "Coded mock-up" })).toMatchAriaSnapshot(expectedFrame(library));

    for (const component of library.components) {
      const demo = SHARED_DEMOS[component.name];
      if (demo === undefined) continue;
      const section = page.locator(`#components > #${component.name}`);
      await expect.soft(section).toMatchAriaSnapshot(expectedDemo(library, component.name, componentTitle(component)));
      for (const [label, words] of Object.entries(demo.behind ?? {})) {
        await section.getByText(label, { exact: true }).click();
        await expect.soft(section.getByText(words, { exact: true })).toBeVisible();
      }
      if (demo.opened === undefined) continue;
      await OPENERS[component.name](section);
      const content = page.locator(`[data-slot="${component.name}-content"]`);
      await expect.soft(content).toMatchAriaSnapshot(expectedContent(demo.opened));
      await page.keyboard.press("Escape");
      await expect(content).toBeHidden();
    }
  });

  test(`${library.name} errors look red`, async ({ page }) => {
    await page.goto(`/mockups/${library.slug}`);
    const fields = page.locator("#components > #input label");
    expect.soft(await redShare(fields.nth(1))).toBeGreaterThan((await redShare(fields.nth(0))) + REDDER);
    const alerts = page.locator("#components > #alert").getByRole("alert");
    expect.soft(await redShare(alerts.nth(1))).toBeGreaterThan((await redShare(alerts.nth(0))) + REDDER);
  });
}
