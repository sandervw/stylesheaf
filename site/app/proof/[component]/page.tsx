import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/proof/base-ui/tabs.tsx";
import { InlineCode, PartsByBase, type PartsLook } from "../../../components/parts-by-base.tsx";
import { componentRoutes, type ComponentAddress } from "../../../lib/component-routes.ts";
import { COMPONENT_DEMOS } from "../../mockups/proof/component-demos.tsx";
import { InstallCommand } from "../install-command.tsx";

const { everyComponent, metadataAt, contentAt } = componentRoutes("proof");
const PARTS_LOOK: PartsLook = {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  line: "border-pf-ink",
  type: "font-pf-type",
  soft: "text-pf-soft",
  mark: "text-pf-mark",
};

export { everyComponent as generateStaticParams, metadataAt as generateMetadata };

/** One component: live preview, install command, and props per base. */
export default async function ComponentPage(address: ComponentAddress) {
  const { name, title, description, commands, variants } = await contentAt(address);
  return (
    <>
      <header className="pf-frame pf-crop relative grid min-w-0 gap-6 px-6 py-10 sm:px-10">
        <div>
          <h1 className="text-5xl leading-none font-[800] tracking-tight sm:text-6xl">{title}</h1>
          <p className="mt-4 text-lg">
            <InlineCode text={description} />
          </p>
        </div>
        <div className="grid gap-5">
          {commands.map((install) => (
            <InstallCommand key={install.baseName} {...install} />
          ))}
        </div>
      </header>
      <section aria-label="Preview" className="pf-frame relative min-w-0 p-8 md:p-12">
        <div className="pf-crop relative grid min-h-48 place-items-center p-3">{COMPONENT_DEMOS[name]}</div>
      </section>
      <section aria-labelledby="props" className="pf-frame relative min-w-0 px-6 py-8 sm:px-10">
        <h2 id="props" className="pf-label mb-5 text-2xl">
          Props
        </h2>
        <PartsByBase variants={variants} look={PARTS_LOOK} />
      </section>
    </>
  );
}
