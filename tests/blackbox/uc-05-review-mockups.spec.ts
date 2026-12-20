import { expect, test } from "@playwright/test";

const MOCKUPS = "/mockups/mission-school";

const CATALOG = [
  "Button",
  "Card",
  "Input",
  "Textarea",
  "Checkbox",
  "Select",
  "Badge",
  "Alert",
  "Tabs",
  "Accordion",
  "Dialog",
  "Tooltip",
];

test("UC-05 Review mock-ups", async ({ page }) => {
  await page.goto(MOCKUPS);

  // Image mock-ups, each captioned with its direction name, each image loaded.
  const images = page.getByRole("region", { name: /^Image mock-ups: \w+/ });
  await expect(images.first()).toBeVisible();
  const figures = images.getByRole("figure");
  expect(await figures.count()).toBeGreaterThan(0);
  for (const figure of await figures.all()) {
    await figure.scrollIntoViewIfNeeded();
    await expect(figure).toHaveAccessibleName(/^\w+: .+/);
    const image = figure.getByRole("img");
    await expect(image).toBeVisible();
    await expect
      .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
      .toBeGreaterThan(0);
  }

  // Then the coded mock-up page, with every catalog component shown.
  const coded = page.getByRole("region", { name: "Coded mock-up" });
  const imagesBox = await images.last().boundingBox();
  const codedBox = await coded.boundingBox();
  expect(codedBox!.y).toBeGreaterThan(imagesBox!.y);
  for (const name of CATALOG) {
    const section = coded.getByRole("region", { name, exact: true });
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole("heading", { name, exact: true })).toBeVisible();
    await expect(coded.getByRole("link", { name, exact: true })).toBeVisible();
  }
  await page.keyboard.press("End");

  // The page source carries a noindex tag.
  const source = await (await page.request.get(MOCKUPS)).text();
  expect(source).toMatch(/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i);

  // The home page does not link to it.
  await page.goto("/");
  const hrefs = await page
    .locator("a[href]")
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
  expect(hrefs.filter((href) => href.includes("/mockups"))).toEqual([]);
});
