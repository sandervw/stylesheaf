/** Writes each built page's Content-Security-Policy, naming its inline scripts. */
import { createHash } from "node:crypto";
import { globSync, readFileSync, writeFileSync } from "node:fs";

const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g;
/** Cloudflare adds its Web Analytics script to production pages. */
const ANALYTICS = "https://static.cloudflareinsights.com";

/** The policy for a page with these inline scripts. */
function contentPolicy(scripts: string[]): string {
  const hashes = scripts.map((script) => `'sha256-${createHash("sha256").update(script).digest("base64")}'`);
  return [
    "default-src 'self'",
    `script-src 'self' ${ANALYTICS} ${[...new Set(hashes)].join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
  ].join("; ");
}

for (const page of globSync("site/out/**/*.html")) {
  const source = readFileSync(page, "utf8");
  if (!source.includes("<head>")) {
    throw new Error(`${page} has no <head> for its content policy`);
  }
  const scripts = Array.from(source.matchAll(INLINE_SCRIPT), ([, script]) => script);
  // First in the head, so it covers every script.
  writeFileSync(page, source.replace("<head>", () => `<head><meta http-equiv="Content-Security-Policy" content="${contentPolicy(scripts)}"/>`));
}
