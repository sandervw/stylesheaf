/** Serves the static site, mapping each registry request's style to its base. */
import { baseOfStyle } from "../core/catalog/index.ts";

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
    return bindings.ASSETS.fetch(new Request(url, request));
  },
};
