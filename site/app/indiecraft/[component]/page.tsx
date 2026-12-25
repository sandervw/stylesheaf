import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/indiecraft/base-ui/tabs.tsx";
import { InlineCode, PartsByBase, type PartsLook } from "../../../components/parts-by-base.tsx";
import { componentRoutes, type ComponentAddress } from "../../../lib/component-routes.ts";
import { COMPONENT_DEMOS } from "../../mockups/indiecraft/component-demos.tsx";
import { InstallCommand } from "../install-command.tsx";
import { Slab, TallSlab } from "../slab.tsx";

const { everyComponent, metadataAt, contentAt } = componentRoutes("indiecraft");
const PARTS_LOOK: PartsLook = {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  line: "border-ic-stamp/40",
  type: "ic-stamp",
  soft: "text-ic-stamp",
  mark: "text-ic-error",
  PartFrame: TallSlab,
};

export { everyComponent as generateStaticParams, metadataAt as generateMetadata };

/** One component: live preview, install command, and props per base. */
export default async function ComponentPage(address: ComponentAddress) {
  const { name, title, description, commands, variants } = await contentAt(address);
  return (
    <>
      <header>
        <Slab className="grid grid-cols-1 gap-8">
          <div>
            <h1 className="ic-heading ic-rolled text-5xl sm:text-6xl">{title}</h1>
            <p className="ic-stamp mt-4 text-xl">
              <InlineCode text={description} />
            </p>
          </div>
          {commands.map((install) => (
            <InstallCommand key={install.baseName} {...install} />
          ))}
        </Slab>
      </header>
      <section aria-label="Preview" className="grid min-h-64 min-w-0 grid-cols-1 place-items-center py-8">
        {COMPONENT_DEMOS[name]}
      </section>
      <section aria-labelledby="props" className="min-w-0">
        <h2 id="props" className="ic-ink mb-6 text-3xl">
          Props
        </h2>
        <PartsByBase variants={variants} look={PARTS_LOOK} />
      </section>
    </>
  );
}
