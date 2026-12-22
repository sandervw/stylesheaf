/** Serves the static site, mapping each registry request's style to its base. */
import { baseOfStyle, SITE_URL } from "../core/catalog/index.ts";

interface Bindings {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

const REGISTRY_PATH = /^\/r\/([^/]+)\/([^/]+\.json)$/;

/** The Worker: registry paths are rewritten; everything else is a plain asset. */
export default {
  async fetch(request: Request, bindings: Bindings): Promise<Response> {
    const url = new URL(request.url);
    const match = REGISTRY_PATH.exec(url.pathname);
    if (match === null) {
      return bindings.ASSETS.fetch(request);
    }
    const [, style, file] = match;
    url.pathname = `/r/${baseOfStyle(style)}/${file}`;
    const response = await bindings.ASSETS.fetch(new Request(url, request));
    if (url.origin === SITE_URL || !response.ok) {
      return response;
    }
    // A preview's items must depend on that preview's items, not production's.
    return new Response((await response.text()).replaceAll(SITE_URL, url.origin), response);
  },
};
