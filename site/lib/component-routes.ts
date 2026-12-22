import type { Metadata } from "next";
import { BASE_NAMES, BASES, basesOf, componentTitle, installCommand, libraryBySlug, type Component } from "../../core/catalog/index.ts";
import { componentParts } from "./component-parts.ts";

export interface ComponentAddress {
  params: Promise<{ component: string }>;
}

/** What every library's component pages load, whatever their look. */
export function componentRoutes(slug: string) {
  const library = libraryBySlug(slug);

  /** The component this address names; throws when there is none. */
  async function componentAt(address: ComponentAddress): Promise<Component> {
    const { component: name } = await address.params;
    const component = library.components.find((candidate) => candidate.name === name);
    if (component === undefined) throw new Error(`No ${library.slug} component ${name}`);
    return component;
  }

  return {
    /** Every component's page, for the static export. */
    everyComponent: () => library.components.map((component) => ({ component: component.name })),

    /** The component's name and what it is. */
    async metadataAt(address: ComponentAddress): Promise<Metadata> {
      const component = await componentAt(address);
      const [mainPart] = componentParts(library.slug, component.name, "base-ui");
      return {
        title: `${componentTitle(component)} · ${library.name}`,
        description: mainPart.description.replaceAll("`", ""),
      };
    },

    /** What one component's page shows. */
    async contentAt(address: ComponentAddress) {
      const component = await componentAt(address);
      const variants = basesOf(component).map((base) => ({ base, parts: componentParts(library.slug, component.name, base) }));
      return {
        name: component.name,
        title: componentTitle(component),
        description: variants[0].parts[0].description,
        commands: BASES.map((base) => ({ baseName: BASE_NAMES[base], command: installCommand(library, component, base) })),
        variants,
      };
    },
  };
}
