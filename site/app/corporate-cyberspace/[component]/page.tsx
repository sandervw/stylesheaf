import type { ComponentProps, ReactNode } from "react";
import { Lettering } from "../../../../registry/corporate-cyberspace/base-ui/lettering.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/corporate-cyberspace/base-ui/tabs.tsx";
import { InlineCode, PartsByBase, type PartsLook } from "../../../components/parts-by-base.tsx";
import { componentRoutes, type ComponentAddress } from "../../../lib/component-routes.ts";
import { COMPONENT_DEMOS } from "../../mockups/corporate-cyberspace/component-demos.tsx";
import { FilmHeader } from "../film-header.tsx";
import { InstallCommand } from "../install-command.tsx";

const { everyComponent, metadataAt, contentAt } = componentRoutes("corporate-cyberspace");

/** Typewritten text that keeps its capitals, as prop names need. */
function Typed({ children }: { children: ReactNode }) {
  return <div className="font-cc-label text-lg normal-case">{children}</div>;
}

/** A tab's panel, with its wire run down to the first heading. */
function PartsPanel(props: ComponentProps<typeof TabsContent>) {
  return <TabsContent className="[--cc-wire-drop:2.85rem]" {...props} />;
}

const PARTS_LOOK: PartsLook = {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent: PartsPanel,
  line: "border-cc-soft/40",
  type: "font-cc-label",
  soft: "text-cc-soft",
  mark: "text-cc-amber",
  PartFrame: Typed,
};

export { everyComponent as generateStaticParams, metadataAt as generateMetadata };

/** One component: live preview, install command, and props per base. */
export default async function ComponentPage(address: ComponentAddress) {
  const { name, title, description, commands, variants } = await contentAt(address);
  return (
    <>
      <FilmHeader name={title} summary={<InlineCode text={description} />}>
        <div className="grid gap-6 px-8 py-8 sm:px-14">
          {commands.map((install) => (
            <InstallCommand key={install.baseName} {...install} />
          ))}
        </div>
      </FilmHeader>
      <section aria-label="Preview" className="grid min-h-60 min-w-0 grid-cols-1 place-items-center cc-row p-8 md:p-12">
        {COMPONENT_DEMOS[name]}
      </section>
      <section aria-labelledby="props" className="min-w-0 cc-row px-6 py-8 sm:px-10">
        <h2 id="props" className="mb-6 text-3xl">
          <Lettering>Props</Lettering>
        </h2>
        <PartsByBase variants={variants} look={PARTS_LOOK} />
      </section>
    </>
  );
}
