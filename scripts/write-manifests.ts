/** Writes one `registry.json` per base for `shadcn build` to read. */
import { mkdirSync, writeFileSync } from "node:fs";
import { BASES, registryManifest } from "../core/catalog/index.ts";

const MANIFEST_FOLDER = ".registry";

mkdirSync(MANIFEST_FOLDER, { recursive: true });
for (const base of BASES) {
  writeFileSync(`${MANIFEST_FOLDER}/${base}.json`, `${JSON.stringify(registryManifest(base), null, 2)}\n`);
}
