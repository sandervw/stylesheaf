import { defineConfig, devices } from "@playwright/test";
import { LOCAL_SERVER, LOCAL_URL } from "../local-site.ts";

/** Screenshots of the signed-off mock-up pages, compared on every run. */
export default defineConfig({
  testDir: ".",
  // One set of baselines, taken on CI's Linux runner.
  snapshotPathTemplate: "{testDir}/signed-off/{arg}{ext}",
  // Just above the drawing noise on CI; the default misses small colour changes.
  expect: { toHaveScreenshot: { threshold: 0.025 } },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? "line" : "list",
  use: { baseURL: LOCAL_URL },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }],
  webServer: LOCAL_SERVER,
});
