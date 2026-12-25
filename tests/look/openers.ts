import type { Locator } from "@playwright/test";

/** Components that need opening to show their look, and how. */
export const OPENERS: Record<string, (section: Locator) => Promise<void>> = {
  dialog: (section) => section.getByRole("button", { name: "Open dialog" }).click(),
  select: (section) => section.getByRole("combobox").click(),
  tooltip: (section) => section.getByRole("button", { name: "Hover me" }).hover(),
};
