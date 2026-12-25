const LOCAL_URL = "http://localhost:8787";

/** The site both Playwright suites test: `BASE_URL`, or the local build. */
export const SITE_URL = process.env.BASE_URL ?? LOCAL_URL;

/** Playwright's settings for serving the local build, when it's tested. */
export const SITE_SERVER = process.env.BASE_URL
  ? undefined
  : { command: "pnpm preview", url: LOCAL_URL, reuseExistingServer: !process.env.CI, cwd: "../.." };
