import { defineConfig, devices } from "@playwright/test";

const LOCAL_URL = "http://localhost:8787";

/** Look-lock screenshots of signed-off pages, compared on every run. */
export default defineConfig({
  testDir: ".",
  reporter: process.env.CI ? "line" : "list",
  use: { baseURL: LOCAL_URL },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "pnpm preview", url: LOCAL_URL, reuseExistingServer: !process.env.CI, cwd: "../.." },
});
