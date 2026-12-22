import type { Metadata } from "next";
import { componentTitle, libraryBySlug } from "../../../core/catalog/index.ts";
import { COMPONENT_DEMOS } from "../mockups/mission-school/component-demos.tsx";

const library = libraryBySlug("mission-school");

export const metadata: Metadata = { title: library.name, description: library.description };

/** Mission School's overview: every component, live, linked to its page. */
export default function MissionSchoolPage() {
  return (
    <>
      <header className="ms-scrap ms-paper-red ms-tear-2 relative px-8 py-9 [--ms-depth:14px]">
        <h1 className="font-ms-hand text-6xl leading-none font-semibold">{library.name}</h1>
        <p className="mt-3">
          {library.era}. {library.description}
        </p>
      </header>
      <div className="grid gap-8 xl:grid-cols-2">
        {library.components.map((component) => (
          <section key={component.name} aria-labelledby={component.name} className="ms-scrap ms-paper-bone relative grid min-w-0 content-start justify-items-start gap-5 p-7 [--ms-depth:12px]">
            <h2 id={component.name} className="font-ms-hand text-4xl leading-none">
              <a href={`/${library.slug}/${component.name}`} className="ms-focus relative underline decoration-ms-mark decoration-2 underline-offset-4">
                {componentTitle(component)}
              </a>
            </h2>
            {COMPONENT_DEMOS[component.name]}
          </section>
        ))}
      </div>
    </>
  );
}
