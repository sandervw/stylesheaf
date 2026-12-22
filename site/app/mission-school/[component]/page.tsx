import type { Metadata } from "next";
import { basesOf, componentTitle, installCommand, libraryBySlug, type Component } from "../../../../core/catalog/index.ts";
import { componentParts } from "../../../lib/component-parts.ts";
import { COMPONENT_DEMOS } from "../../mockups/mission-school/component-demos.tsx";
import { InstallCommand } from "../install-command.tsx";
import { InlineCode, PartsByBase } from "../parts.tsx";

interface Address {
  params: Promise<{ component: string }>;
}

const library = libraryBySlug("mission-school");
const SHEET = "ms-scrap ms-paper-bone relative min-w-0 p-7 md:p-9 [--ms-depth:14px]";

/** The component this address names; throws when there is none. */
async function componentAt(address: Address): Promise<Component> {
  const { component: name } = await address.params;
  const component = library.components.find((candidate) => candidate.name === name);
  if (component === undefined) throw new Error(`No ${library.slug} component ${name}`);
  return component;
}

/** Every component's page, for the static export. */
function everyComponent() {
  return library.components.map((component) => ({ component: component.name }));
}

export { everyComponent as generateStaticParams };

/** The component's name and what it is. */
export async function generateMetadata(address: Address): Promise<Metadata> {
  const component = await componentAt(address);
  const [mainPart] = componentParts(library.slug, component.name, "base-ui");
  return {
    title: `${componentTitle(component)} · ${library.name}`,
    description: mainPart.description.replaceAll("`", ""),
  };
}

/** One component: live preview, install command, and props per base. */
export default async function ComponentPage(address: Address) {
  const component = await componentAt(address);
  const variants = basesOf(component).map((base) => ({ base, parts: componentParts(library.slug, component.name, base) }));
  return (
    <>
      <header className={`${SHEET} grid gap-6`}>
        <div>
          <h1 className="font-ms-hand text-6xl leading-none font-semibold">{componentTitle(component)}</h1>
          <p className="mt-3">
            <InlineCode text={variants[0].parts[0].description} />
          </p>
        </div>
        <InstallCommand command={installCommand(library, component)} />
      </header>
      <section aria-label="Preview" className="ms-scrap ms-paper-bone ms-tear-2 relative grid min-h-64 min-w-0 place-items-center p-7 md:p-12 [--ms-depth:14px]">
        {COMPONENT_DEMOS[component.name]}
      </section>
      <section aria-labelledby="props" className={`${SHEET} ms-tear-3`}>
        <h2 id="props" className="mb-4 font-ms-hand text-4xl leading-none">
          Props
        </h2>
        <PartsByBase variants={variants} />
      </section>
    </>
  );
}
