import { expect, test, type Locator } from "@playwright/test";

// Every catalog component, with something its preview must show.
const CATALOG: Record<string, (section: Locator) => Locator> = {
  Button: (section) => section.getByRole("button", { name: "Primary" }),
  Card: (section) => section.getByText("A simple card"),
  Input: (section) => section.getByRole("textbox", { name: "Name" }),
  Textarea: (section) => section.getByRole("textbox", { name: "Message" }),
  Checkbox: (section) => section.getByRole("checkbox").first(),
  Select: (section) => section.getByRole("combobox"),
  Badge: (section) => section.getByText("New", { exact: true }),
  Alert: (section) => section.getByRole("alert").first(),
  Tabs: (section) => section.getByRole("tablist"),
  Accordion: (section) => section.getByRole("button", { name: "What is Mission School?" }),
  Dialog: (section) => section.getByRole("button", { name: "Open dialog" }),
  Tooltip: (section) => section.getByRole("button", { name: "Hover me" }),
  Empty: (section) => section.getByText("No homework yet"),
  Face: (section) => section.getByRole("figure").first(),
};

test("UC-01 Browse a library", async ({ page }) => {
  await page.goto("/");

  // The home page lists each live library with its name and era.
  const libraries = page.getByRole("main").getByRole("listitem").getByRole("link");
  await expect(libraries).toHaveCount(6);
  await expect(libraries.nth(0)).toHaveAccessibleName(/Mission School.*1990s/);
  await expect(libraries.nth(1)).toHaveAccessibleName(/Indiecraft.*2000s/);
  await expect(libraries.nth(2)).toHaveAccessibleName(/Corporate Cyberspace.*2000s/);
  await expect(libraries.nth(3)).toHaveAccessibleName(/Googie Kitsch.*1950s/);
  await expect(libraries.nth(4)).toHaveAccessibleName(/Wacky Pomo.*1990s/);
  await expect(libraries.nth(5)).toHaveAccessibleName(/Proof.*1950s/);

  await libraries.nth(0).click();
  await expect(page).toHaveURL(/\/mission-school$/);
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { name: "Mission School", level: 1 })).toBeVisible();

  // The library page shows every component, and nothing outside the catalog.
  const names = Object.keys(CATALOG);
  await expect(main.getByRole("heading", { level: 2 })).toHaveText(names);

  // Each is previewed, and each links to its own page.
  for (const name of names) {
    const section = main.getByRole("region", { name, exact: true });
    await section.scrollIntoViewIfNeeded();
    await expect(CATALOG[name](section)).toBeVisible();
    const path = `/mission-school/${name.toLowerCase()}`;
    await expect(section.getByRole("link", { name, exact: true })).toHaveAttribute("href", path);
    expect((await page.request.get(path)).status(), path).toBe(200);
  }

  await main.getByRole("link", { name: "Face", exact: true }).click();
  await expect(page).toHaveURL(/\/mission-school\/face$/);
  await expect(main.getByRole("heading", { name: "Face", level: 1 })).toBeVisible();
});
