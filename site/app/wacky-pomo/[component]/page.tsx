import type { ReactNode } from "react";
import { Board } from "../../../../registry/wacky-pomo/base-ui/board.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/wacky-pomo/base-ui/tabs.tsx";
import { InlineCode, PartsByBase, type PartsLook } from "../../../components/parts-by-base.tsx";
import { componentRoutes, type ComponentAddress } from "../../../lib/component-routes.ts";
import { COMPONENT_DEMOS } from "../../mockups/wacky-pomo/catalog-demos.tsx";
import { BannerHeader } from "../banner-header.tsx";
import { InstallCommand } from "../install-command.tsx";

const { everyComponent, metadataAt, contentAt } = componentRoutes("wacky-pomo");

/** One part, in the wall's navy text. */
function PartText({ children }: { children: ReactNode }) {
  return <div className="wp-text text-lg text-wp-navy">{children}</div>;
}

const PARTS_LOOK: PartsLook = {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  line: "border-wp-navy/25",
  type: "font-[family-name:var(--font-wp-code)] font-normal",
  soft: "text-wp-night/80",
  mark: "text-wp-hot",
  PartFrame: PartText,
};

export { everyComponent as generateStaticParams, metadataAt as generateMetadata };

/** One component: live preview, install command, and props per base. */
export default async function ComponentPage(address: ComponentAddress) {
  const { name, title, description, commands, variants } = await contentAt(address);
  return (
    <>
      <BannerHeader name={title} summary={<InlineCode text={description} />} />
      <div className="grid grid-cols-1 gap-8">
        {commands.map((install) => (
          <InstallCommand key={install.baseName} {...install} />
        ))}
      </div>
      <section aria-label="Preview" className="relative isolate grid min-h-60 min-w-0 grid-cols-1 place-items-center px-6 py-14 sm:px-10">
        <Board outline="M2 5L100 0 98 100 0 96Z" className="text-wp-lavender" />
        {COMPONENT_DEMOS[name]}
      </section>
      <section aria-labelledby="props" className="min-w-0">
        <h2 id="props" className="mb-6 w-fit -rotate-3 wp-display text-5xl">
          Props
        </h2>
        <PartsByBase variants={variants} look={PARTS_LOOK} />
      </section>
    </>
  );
}
