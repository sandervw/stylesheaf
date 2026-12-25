/** Writes one `registry.json` per base for `shadcn build` to read. */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import postcss, { type ChildNode, type Container } from "postcss";
import typescript from "typescript";
import { type Base, BASES, type CssRules, installedComponents, liveLibraries, type LibrarySource, registryManifest, sourcePath } from "../core/catalog/index.ts";

const MANIFEST_FOLDER = ".registry";

/** A rule's key: its selector, or its at-rule name and parameters. */
function keyOf(node: ChildNode): string {
  if (node.type === "atrule") return `@${node.name} ${node.params}`.trim();
  if (node.type === "rule") return node.selector;
  throw node.error("A theme holds only rules, at-rules, and declarations");
}

/** Adds a stylesheet's nodes to the rules, joining repeated selectors. */
function addRules(container: Container, rules: CssRules): CssRules {
  for (const node of container.nodes ?? []) {
    if (node.type === "comment") continue;
    if (node.type === "decl") {
      if (node.prop in rules) throw node.error(`Repeated ${node.prop}: a registry item keeps only one`);
      rules[node.prop] = node.important ? `${node.value} !important` : node.value;
      continue;
    }
    const key = keyOf(node);
    rules[key] = addRules(node as Container, (rules[key] ?? {}) as CssRules);
  }
  return rules;
}

/** Reads each live library's theme and component imports for one base. */
function readSources(base: Base): LibrarySource[] {
  return liveLibraries().map((library) => ({
    library,
    theme: addRules(postcss.parse(readFileSync(`registry/${library.slug}/theme.css`, "utf8")), {}),
    imports: Object.fromEntries(
      installedComponents(library).map((component) => {
        const source = readFileSync(sourcePath(library, component, base), "utf8");
        return [component.name, typescript.preProcessFile(source).importedFiles.map((imported) => imported.fileName)];
      }),
    ),
  }));
}

mkdirSync(MANIFEST_FOLDER, { recursive: true });
for (const base of BASES) {
  writeFileSync(`${MANIFEST_FOLDER}/${base}.json`, `${JSON.stringify(registryManifest(base, readSources(base)), null, 2)}\n`);
}
