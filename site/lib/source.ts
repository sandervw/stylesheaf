import { loader, type StaticSource } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { basesOf, componentTitle, liveLibraries, type Component, type Library } from "../../core/catalog/index.ts";
import { componentParts } from "./component-parts.ts";

const docs = defineDocs({
  dir: "content/docs",
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

/** What search knows of one component: its parts and their props. */
function componentPage(library: Library, component: Component) {
  const parts = basesOf(component).flatMap((base) => componentParts(library.slug, component.name, base));
  const contents = new Set(parts.map((part) => [part.description, ...part.props.map((property) => property.name)].join(" ")));
  return {
    type: "page" as const,
    path: `${library.slug}/${component.name}.mdx`,
    data: {
      title: componentTitle(component),
      description: parts[0].description,
      structuredData: { headings: [], contents: [...contents].map((content) => ({ heading: undefined, content })) },
    },
  };
}

/** The live libraries' pages, which the catalog lists instead of MDX files. */
function libraryPages(): StaticSource {
  return {
    files: liveLibraries().flatMap((library) => [
      {
        type: "page" as const,
        path: `${library.slug}/index.mdx`,
        data: {
          title: library.name,
          description: library.description,
          structuredData: { headings: [], contents: [{ heading: undefined, content: `${library.era} ${library.description}` }] },
        },
      },
      ...library.components.map((component) => componentPage(library, component)),
    ]),
  };
}

/** Every page search finds: the docs and the live libraries. */
export const source = loader({ docs: docs.toFumadocsSource(), libraries: libraryPages() }, { baseUrl: "/" });
