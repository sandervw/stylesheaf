import { expect, test, type Locator } from "@playwright/test";
import { signedOffLibraries } from "../../core/catalog/index.ts";

/** Components that need opening to show their look, and how. */
const OPENERS: Record<string, (section: Locator) => Promise<void>> = {
  dialog: (section) => section.getByRole("button", { name: "Open dialog" }).click(),
  select: (section) => section.getByRole("combobox").click(),
  tooltip: (section) => section.getByRole("button", { name: "Hover me" }).hover(),
};

for (const library of signedOffLibraries()) {
  for (const { name } of library.components) {
    test(`${library.name} ${name} keeps its signed-off look`, async ({ page }) => {
      test.skip(process.platform !== "linux", "The baselines come from CI's Linux runner.");
      await page.goto(`/mockups/${library.slug}`);
      const section = page.locator(`#components > #${name}`);
      await expect(section).toHaveScreenshot(`${library.slug}-${name}.png`);

      const open = OPENERS[name];
      if (open === undefined) return;
      await open(section);
      await expect(page.locator(`[data-slot="${name}-content"]`)).toHaveScreenshot(`${library.slug}-${name}-open.png`);
    });
  }
}
