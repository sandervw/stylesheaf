import type { Metadata } from "next";
import { componentTitle, libraryBySlug } from "../../../core/catalog/index.ts";
import { Lettering } from "../../../registry/corporate-cyberspace/base-ui/lettering.tsx";
import { COMPONENT_DEMOS } from "../mockups/corporate-cyberspace/component-demos.tsx";
import { FilmHeader } from "./film-header.tsx";

const library = libraryBySlug("corporate-cyberspace");

export const metadata: Metadata = { title: library.name, description: library.description };

/** Corporate Cyberspace's overview: every component, live, linked to its page. */
export default function CorporateCyberspacePage() {
  return (
    <>
      <FilmHeader name={library.name} summary={`${library.era}. ${library.description}`} />
      <div className="grid grid-cols-1 gap-14 sm:p-4 xl:grid-cols-2">
        {library.components.map((component) => (
          <section key={component.name} aria-labelledby={component.name} className={`grid grid-cols-1 content-start justify-items-start gap-5 ${component.name === "button" ? "xl:col-span-2" : ""}`}>
            <h2 id={component.name} className="text-3xl">
              <a href={`/${library.slug}/${component.name}`} className="hover:text-cc-lime focus-visible:cc-ring">
                <Lettering>{componentTitle(component)}</Lettering>
              </a>
            </h2>
            <div className="grid w-full grid-cols-1 justify-items-start">{COMPONENT_DEMOS[component.name]}</div>
          </section>
        ))}
      </div>
    </>
  );
}
