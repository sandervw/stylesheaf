import type { Base } from "./library.ts";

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
    homepage: "https://stylesheaf.dev",
    items: [],
  };
}
