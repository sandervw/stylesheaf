import type { ReactNode } from "react";
import { Lettering } from "../../../../registry/googie-kitsch/base-ui/lettering.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/googie-kitsch/base-ui/tabs.tsx";
import { InlineCode, PartsByBase, type PartsLook } from "../../../components/parts-by-base.tsx";
import { componentRoutes, type ComponentAddress } from "../../../lib/component-routes.ts";
import { COMPONENT_DEMOS } from "../../mockups/googie-kitsch/component-demos.tsx";
import { InstallCommand } from "../install-command.tsx";
import { SignHeader } from "../sign-header.tsx";

const { everyComponent, metadataAt, contentAt } = componentRoutes("googie-kitsch");

/** One part, in the signs' small print. */
function SmallPrint({ children }: { children: ReactNode }) {
  return <div className="gk-text text-lg">{children}</div>;
}

const PARTS_LOOK: PartsLook = {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  line: "border-gk-edge/30",
  type: "font-mono font-normal",
  soft: "text-gk-paper/80",
  mark: "text-gk-coral",
  PartFrame: SmallPrint,
};

export { everyComponent as generateStaticParams, metadataAt as generateMetadata };

/** One component: live preview, install command, and props per base. */
export default async function ComponentPage(address: ComponentAddress) {
  const { name, title, description, commands, variants } = await contentAt(address);
  return (
    <>
      <SignHeader name={title} summary={<InlineCode text={description} />} />
      <div className="grid grid-cols-1 gap-8">
        {commands.map((install) => (
          <InstallCommand key={install.baseName} {...install} />
        ))}
      </div>
      <section aria-label="Preview" className="grid min-h-60 min-w-0 grid-cols-1 place-items-center border-y-[2.5px] border-gk-edge py-14 sm:px-8">
        {COMPONENT_DEMOS[name]}
      </section>
      <section aria-labelledby="props" className="min-w-0">
        <h2 id="props" className="mb-6 text-4xl">
          <Lettering>Props</Lettering>
        </h2>
        <PartsByBase variants={variants} look={PARTS_LOOK} />
      </section>
    </>
  );
}
