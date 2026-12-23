import type { MetadataRoute } from "next";
import { SITE_URL } from "../../core/catalog/index.ts";

export const dynamic = "force-static";

/** Welcomes every crawler; `/cdn-cgi/` holds only Cloudflare's own endpoints. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/cdn-cgi/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
