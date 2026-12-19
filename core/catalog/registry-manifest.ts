import type { Base } from "./library.ts";

/** The production site, which also serves the registry. */
export const SITE_URL = "https://stylesheaf.dev";

export interface RegistryManifest {
  $schema: string;
  name: string;
  homepage: string;
  items: object[];
}

/** The `registry.json` that `shadcn build` reads for one base. */
export function registryManifest(base: Base): RegistryManifest {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: `stylesheaf-${base}`,
    homepage: SITE_URL,
    items: [],
  };
}
