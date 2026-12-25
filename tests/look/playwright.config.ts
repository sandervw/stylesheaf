import { defineConfig, devices } from "@playwright/test";
import { LOCAL_SERVER, LOCAL_URL } from "../local-site.ts";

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
  use: { baseURL: process.env.BASE_URL ?? LOCAL_URL },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }],
  webServer: process.env.BASE_URL ? undefined : LOCAL_SERVER,
});
