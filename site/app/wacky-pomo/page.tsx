import type { Metadata } from "next";
import { componentTitle, libraryBySlug } from "../../../core/catalog/index.ts";
import { COMPONENT_DEMOS } from "../mockups/wacky-pomo/catalog-demos.tsx";
import { BannerHeader } from "./banner-header.tsx";

const library = libraryBySlug("wacky-pomo");

export const metadata: Metadata = { title: library.name, description: library.description };

/** Wacky Pomo's overview: every component, live, linked to its page. */
export default function WackyPomoPage() {
  return (
    <>
      <BannerHeader isLibrary name={library.name} summary={`${library.era}. ${library.description}`} />
      <div className="grid grid-cols-1 gap-14 xl:grid-cols-2">
        {library.components.map((component, place) => (
          <section key={component.name} aria-labelledby={component.name} className={`grid grid-cols-1 content-start justify-items-start gap-5 ${component.name === "button" ? "xl:col-span-2" : ""}`}>
            <h2 id={component.name} className="wp-display text-[40px]" style={{ rotate: `${(place % 3) - 2}deg` }}>
              <a href={`/${library.slug}/${component.name}`} className="hover:text-wp-hot focus-visible:wp-box-ring">
                {componentTitle(component)}
              </a>
            </h2>
            <div className="grid w-full grid-cols-1 justify-items-start pl-2">{COMPONENT_DEMOS[component.name]}</div>
          </section>
        ))}
      </div>
    </>
  );
}
