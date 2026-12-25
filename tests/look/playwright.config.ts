import { defineConfig, devices } from "@playwright/test";
import { SITE_SERVER, SITE_URL } from "../local-site.ts";

/** Screenshots of the signed-off mock-up pages, compared on every run. */
export default defineConfig({
  testDir: ".",
  // One set of baselines, taken on CI's Linux runner.
  snapshotPathTemplate: "{testDir}/signed-off/{arg}{ext}",
  // The default misses small colour changes.
  expect: { toHaveScreenshot: { threshold: 0.01 } },
  fullyParallel: true,
  // The browser rarely draws faintly differently; a real change fails twice.
  retries: 1,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? "line" : "list",
  use: { baseURL: SITE_URL },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }],
  webServer: SITE_SERVER,
});
