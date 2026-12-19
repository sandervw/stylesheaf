import { defineConfig, devices } from "@playwright/test";

const LOCAL_URL = "http://localhost:8787";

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
    : { command: "pnpm preview", url: LOCAL_URL, reuseExistingServer: !process.env.CI, cwd: "../.." },
});
