import type { Base, Component, Library } from "./library.ts";

/** The production site, which also serves the registry. */
export const SITE_URL = "https://stylesheaf.dev";

/** The registry item that installs a component. */
export function componentItemName(library: Library, componentName: string): string {
  return `${library.slug}-${componentName}`;
}

/** The registry item that installs a library's theme. */
export function themeItemName(library: Library): string {
  return `${library.slug}-theme`;
}

/** Where the shadcn CLI fetches an item for one base. */
export function itemUrl(itemName: string, base: Base): string {
  return `${SITE_URL}/r/${base}/${itemName}.json`;
}

/** The shadcn command that adds a component to one base's project. */
export function installCommand(library: Library, component: Component, base: Base): string {
  return `npx shadcn@latest add ${itemUrl(componentItemName(library, component.name), base)}`;
}
