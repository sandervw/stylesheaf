import { type Base, basesOf, type Component, componentTitle, installedComponents, type Library } from "./library.ts";
import { componentItemName, itemUrl, SITE_URL, themeItemName } from "./registry-item.ts";

/** A stylesheet as nested objects, keyed by selector, at-rule, or property. */
export interface CssRules {
  [key: string]: string | CssRules;
}

/** What the build read from one library's source, for one base. */
export interface LibrarySource {
  library: Library;
  theme: CssRules;
  /** Each component's import specifiers, by component name. */
  imports: Record<string, readonly string[]>;
}

/** One file an item copies into a project. */
export interface RegistryFile {
  path: string;
  type: "registry:ui";
  target: string;
}

export interface RegistryItem {
  name: string;
  type: "registry:ui" | "registry:style";
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
  cssVars?: { theme: CssRules };
  css?: CssRules;
}

export interface RegistryManifest {
  $schema: string;
  name: string;
  homepage: string;
  items: RegistryItem[];
}

const THEME_IMPORT = /^@import ['"]([^'"]+)['"]$/;
/** What every shadcn project already has. */
const PROJECT_IMPORT = /^(react$|@\/)/;

/** The npm package a specifier such as `radix-ui/internal` comes from. */
function packageOf(specifier: string): string {
  return specifier.split("/", specifier.startsWith("@") ? 2 : 1).join("/");
}

/** The npm packages these specifiers need, once each. */
function packagesOf(specifiers: readonly string[]): string[] {
  const external = specifiers.filter((specifier) => !specifier.startsWith(".") && !PROJECT_IMPORT.test(specifier));
  return [...new Set(external.map(packageOf))];
}

/** Where a component's source for one base lives in this repository. */
export function sourcePath(library: Library, component: Component, base: Base): string {
  const ownBases = basesOf(component);
  const folder = ownBases.includes(base) ? base : ownBases[0];
  return `registry/${library.slug}/${folder}/${component.name}.tsx`;
}

/** A theme split the way the shadcn CLI merges it. */
function themeStyles(theme: CssRules): Required<Pick<RegistryItem, "cssVars" | "css">> {
  const { "@theme": variables, ...rules } = theme as Record<string, CssRules>;
  const entries = Object.entries(rules);
  const keyframes = entries.filter(([key]) => key.startsWith("@keyframes"));
  // Without the space, the CLI names every colour twice.
  const themeVariables = Object.entries(variables).map(([name, value]) => [name.replace(/^--/, ""), ` ${value}`]);
  return {
    cssVars: { theme: Object.fromEntries(themeVariables) },
    css: {
      ...Object.fromEntries(entries.filter(([key]) => !key.startsWith("@keyframes"))),
      // The CLI moves top-level keyframes where Tailwind drops them.
      "@layer base": { ...rules["@layer base"], ...Object.fromEntries(keyframes) },
    },
  };
}

/** The item carrying a library's variables, fonts, and textures. */
function themeItem({ library, theme }: LibrarySource): RegistryItem {
  const imports = Object.keys(theme).flatMap((key) => THEME_IMPORT.exec(key)?.[1] ?? []);
  return {
    name: themeItemName(library),
    type: "registry:style",
    title: `${library.name} theme`,
    description: library.description,
    dependencies: packagesOf(imports),
    registryDependencies: [],
    files: [],
    ...themeStyles(theme),
  };
}

/** A component's own-folder imports: stylesheets, then sibling components. */
function ownImports(specifiers: readonly string[]): [stylesheets: string[], siblings: string[]] {
  const names = specifiers.filter((specifier) => specifier.startsWith("./")).map((specifier) => specifier.slice(2));
  return [names.filter((name) => name.endsWith(".css")), names.filter((name) => !name.endsWith(".css"))];
}

/** The item for one component, with its theme and sibling components. */
function componentItem({ library, imports }: LibrarySource, component: Component, base: Base): RegistryItem {
  const specifiers = imports[component.name];
  const [stylesheets, siblings] = ownImports(specifiers);
  const source = sourcePath(library, component, base);
  return {
    name: componentItemName(library, component.name),
    type: "registry:ui",
    title: `${library.name} ${componentTitle(component)}`,
    description: library.description,
    dependencies: packagesOf(specifiers),
    registryDependencies: [themeItemName(library), ...siblings.map((sibling) => componentItemName(library, sibling))].map((item) => itemUrl(item, base)),
    files: [
      { path: source, type: "registry:ui", target: `@ui/${component.name}.tsx` },
      ...stylesheets.map((name): RegistryFile => ({ path: source.replace(/[^/]+$/, name), type: "registry:ui", target: `@ui/${name}` })),
    ],
  };
}

/** The `registry.json` that `shadcn build` reads for one base. */
export function registryManifest(base: Base, sources: readonly LibrarySource[]): RegistryManifest {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    // shadcn's health check compares this with our listed name.
    name: "stylesheaf",
    homepage: SITE_URL,
    items: sources.flatMap((source) => [
      themeItem(source),
      ...installedComponents(source.library).map((component) => componentItem(source, component, base)),
    ]),
  };
}
