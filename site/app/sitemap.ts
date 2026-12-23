import type { MetadataRoute } from "next";
import { source } from "@/lib/source";
import { SITE_URL } from "../../core/catalog/index.ts";

export const dynamic = "force-static";

/** The home page, the docs, and every live library's pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...source.getPages().map((page) => page.url)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
