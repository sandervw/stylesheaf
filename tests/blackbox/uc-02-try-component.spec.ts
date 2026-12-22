import { expect, test } from "@playwright/test";

test("UC-02 Try a component", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const preview = page.getByRole("region", { name: "Preview" });
  const props = page.getByRole("region", { name: "Props" });

  // The dialog opens with the mouse and closes with Escape.
  await page.goto("/mission-school/dialog");
  await expect(props.getByRole("rowheader", { name: "onOpenChange", exact: true })).toBeVisible();
  await preview.getByRole("button", { name: "Open dialog" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  // Tabs switch with the mouse, then with the arrow keys alone.
  await page.goto("/mission-school/tabs");
  await expect(props.getByRole("rowheader", { name: "defaultValue", exact: true })).toBeVisible();
  await preview.getByRole("tab", { name: "Usage" }).click();
  await expect(preview.getByRole("tabpanel", { name: "Usage" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(preview.getByRole("tab", { name: "API" })).toBeFocused();
  await expect
    .soft(preview.getByRole("tabpanel", { name: "API" }), "ArrowRight switches to the next tab")
    .toBeVisible();

  // The copy control puts the exact install command shown on the clipboard.
  await page.goto("/mission-school/button");
  await expect(props.getByRole("rowheader", { name: "variant", exact: true })).toBeVisible();
  await expect(page.getByRole("group", { name: "Radix" }).getByText(/shadcn.* add .*mission-school-button/)).toBeVisible();
  const install = page.getByRole("group", { name: "Base UI" });
  const command = install.getByText(/shadcn.* add .*mission-school-button/);
  const shown = await command.innerText();
  await install.getByRole("button", { name: "Copy" }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(shown);
});
