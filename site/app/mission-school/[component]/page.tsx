import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/mission-school/base-ui/tabs.tsx";
import { InlineCode, PartsByBase, type PartsLook } from "../../../components/parts-by-base.tsx";
import { componentRoutes, type ComponentAddress } from "../../../lib/component-routes.ts";
import { COMPONENT_DEMOS } from "../../mockups/mission-school/component-demos.tsx";
import { InstallCommand } from "../install-command.tsx";

const { everyComponent, metadataAt, contentAt } = componentRoutes("mission-school");
const SHEET = "ms-scrap ms-paper-bone relative min-w-0 p-7 md:p-9 [--ms-depth:14px]";
const PARTS_LOOK: PartsLook = {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  line: "border-ms-ink/25",
  type: "font-ms-type",
  soft: "text-ms-soft",
  mark: "text-ms-mark",
};

export { everyComponent as generateStaticParams, metadataAt as generateMetadata };

/** One component: live preview, install command, and props per base. */
export default async function ComponentPage(address: ComponentAddress) {
  const { name, title, description, commands, variants } = await contentAt(address);
  return (
    <>
      <header className={`${SHEET} grid gap-6`}>
        <div>
          <h1 className="font-ms-hand text-6xl leading-none font-semibold">{title}</h1>
          <p className="mt-3">
            <InlineCode text={description} />
          </p>
        </div>
        <div className="grid gap-5">
          {commands.map((install) => (
            <InstallCommand key={install.baseName} {...install} />
          ))}
        </div>
      </header>
      <section aria-label="Preview" className="ms-scrap ms-paper-bone ms-tear-2 relative grid min-h-64 min-w-0 place-items-center p-7 md:p-12 [--ms-depth:14px]">
        {COMPONENT_DEMOS[name]}
      </section>
      <section aria-labelledby="props" className={`${SHEET} ms-tear-3`}>
        <h2 id="props" className="mb-4 font-ms-hand text-4xl leading-none">
          Props
        </h2>
        <PartsByBase variants={variants} look={PARTS_LOOK} />
      </section>
    </>
  );
}
