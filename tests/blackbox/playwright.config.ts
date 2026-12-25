import { defineConfig, devices } from "@playwright/test";
import { SITE_SERVER, SITE_URL } from "../local-site.ts";

/** Black-box specs against the built site; runs fail past 90 seconds. */
export default defineConfig({
  testDir: ".",
  globalTimeout: 90_000,
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? "line" : "list",
  use: { baseURL: SITE_URL },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }],
  webServer: SITE_SERVER,
});
