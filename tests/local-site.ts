/** The built site served locally by Wrangler, for both Playwright suites. */
export const LOCAL_URL = "http://localhost:8787";

/** Playwright's web server settings for the local site. */
export const LOCAL_SERVER = {
  command: "pnpm preview",
  url: LOCAL_URL,
  reuseExistingServer: !process.env.CI,
  cwd: "../..",
};
