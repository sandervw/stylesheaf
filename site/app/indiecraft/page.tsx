import type { Metadata } from "next";
import { componentTitle, libraryBySlug } from "../../../core/catalog/index.ts";
import { COMPONENT_DEMOS } from "../mockups/indiecraft/component-demos.tsx";
import { Slab } from "./slab.tsx";

const library = libraryBySlug("indiecraft");

export const metadata: Metadata = { title: library.name, description: library.description };

/** Indiecraft's overview: every component, live, linked to its page. */
export default function IndiecraftPage() {
  return (
    <>
      <header>
        <Slab className="grid gap-5">
          <h1 className="ic-heading ic-rolled text-5xl sm:text-7xl">{library.name}</h1>
          <p className="ic-stamp max-w-2xl text-2xl">
            {library.era}. {library.description}
          </p>
        </Slab>
      </header>
      <div className="grid grid-cols-1 gap-12 sm:p-4 xl:grid-cols-2">
        {library.components.map((component) => (
          <section key={component.name} aria-labelledby={component.name} className={`grid grid-cols-1 content-start justify-items-start gap-5 ${component.name === "button" ? "xl:col-span-2" : ""}`}>
            <h2 id={component.name} className="ic-ink text-2xl">
              <a href={`/${library.slug}/${component.name}`} className="ic-link rounded-md outline-none focus-visible:ic-focus">
                {componentTitle(component)}
              </a>
            </h2>
            <div className="grid w-full grid-cols-1 justify-items-start">{COMPONENT_DEMOS[component.name]}</div>
          </section>
        ))}
      </div>
    </>
  );
}
