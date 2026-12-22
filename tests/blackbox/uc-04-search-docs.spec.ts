import { expect, test } from "@playwright/test";

test("UC-04 Search the docs", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search" }).click();
  const search = page.getByRole("dialog", { name: "Search" });
  const input = search.getByRole("combobox", { name: "Search" });
  await expect(input).toBeVisible();

  // Results appear as you type, before the word is finished.
  const results = search.getByRole("option");
  await input.pressSequentially("dia");
  await expect(results.first()).toBeVisible();
  await input.pressSequentially("log");
  await expect(input).toHaveValue("dialog");

  // Choosing the first result opens the Mission School dialog page.
  await expect(results.first()).toContainText("Mission School");
  await expect(results.first()).toContainText("Dialog");
  await results.first().click();
  await expect(page).toHaveURL(/\/mission-school\/dialog$/);
  await expect(page.getByRole("heading", { name: "Dialog", level: 1 })).toBeVisible();
  await expect(search).toBeHidden();
});
