import { defineConfig, devices } from "@playwright/test";
import { LOCAL_SERVER, LOCAL_URL } from "../local-site.ts";

/** Look-lock screenshots of signed-off pages, compared on every run. */
export default defineConfig({
  testDir: ".",
  reporter: process.env.CI ? "line" : "list",
  use: { baseURL: LOCAL_URL },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }],
  webServer: LOCAL_SERVER,
});
