import { defineConfig, devices } from "@playwright/test";
import { LOCAL_SERVER, LOCAL_URL } from "../local-site.ts";

/** Black-box specs against the built site; runs fail past 90 seconds. */
export default defineConfig({
  testDir: ".",
  globalTimeout: 90_000,
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? "line" : "list",
  use: { baseURL: process.env.BASE_URL ?? LOCAL_URL },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }],
  webServer: process.env.BASE_URL
    ? undefined
    : LOCAL_SERVER,
});
