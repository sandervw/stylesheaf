import type { Metadata } from "next";
import { componentTitle, libraryBySlug } from "../../../core/catalog/index.ts";
import { COMPONENT_DEMOS } from "../mockups/proof/component-demos.tsx";

const library = libraryBySlug("proof");

export const metadata: Metadata = { title: library.name, description: library.description };

/** Proof's overview: every component, live, linked to its page. */
export default function ProofPage() {
  return (
    <>
      <header className="pf-frame pf-crop relative grid gap-4 px-6 py-10 sm:px-10">
        <h1 className="text-6xl leading-none font-[800] tracking-tight sm:text-7xl">{library.name}</h1>
        <p className="pf-label max-w-2xl text-xl tracking-[0.07em]">
          {library.era}. {library.description}
        </p>
        <p className="text-pf-mark/93 absolute top-10 right-10 hidden -rotate-12 gap-2 font-pf-hand text-2xl leading-7 uppercase xl:flex">
          <span aria-hidden className="pf-mark-arrow" />
          <span>
            clear
            <br />
            and short.
          </span>
        </p>
      </header>
      <div className="pf-frame relative grid grid-cols-1 gap-12 p-7 sm:p-8 xl:grid-cols-2">
        {library.components.map((component) => (
          <section key={component.name} aria-labelledby={component.name} className={`grid min-w-0 content-start justify-items-start gap-7 ${component.name === "button" ? "xl:col-span-2" : ""}`}>
            <h2 id={component.name} className="pf-label text-xl">
              <a href={`/${library.slug}/${component.name}`} className="relative pf-mark-underline focus-visible:pf-aim">
                {componentTitle(component)}
              </a>
            </h2>
            <div className="pf-crop relative grid w-full justify-items-start p-3">{COMPONENT_DEMOS[component.name]}</div>
          </section>
        ))}
      </div>
    </>
  );
}
