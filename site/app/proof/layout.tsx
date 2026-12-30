import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../mockups/proof/library.css";
import { isLive, libraryBySlug } from "../../../core/catalog/index.ts";
import { ComponentList, type ComponentListLook } from "../../components/component-list.tsx";
import { GITHUB_URL } from "../../lib/layout.shared.tsx";
import { ColourBar, Registration } from "./printer-marks.tsx";
import { SearchField } from "./search-field.tsx";

const library = libraryBySlug("proof");
const NAV_LINK = "pf-label relative text-[17px] hover:pf-mark-underline focus-visible:pf-aim";

/** A numbered list; the open page's component is circled in pencil. */
const LIST_LOOK: ComponentListLook = {
  frame: "pf-frame relative h-fit p-5 max-md:order-last",
  home: "pf-label relative text-xl hover:pf-mark-underline focus-visible:pf-aim",
  list: "mt-3 grid gap-3.5 border-t-2 border-pf-ink pt-5 text-[17px] pf-label [counter-reset:place] max-md:grid-cols-2 *:gap-3 *:[counter-increment:place] *:before:w-[1.7em] *:before:content-[counter(place,decimal-leading-zero)_'.']",
  link: "relative hover:pf-mark-underline focus-visible:pf-aim aria-[current=page]:pf-mark-circle",
};

/** Search engines stay out until the library is live. */
export const metadata: Metadata = isLive(library) ? {} : { robots: { index: false, follow: false } };

/** The inked bar across the top. */
function NavBar() {
  return (
    <nav aria-label="Site" className="pf-frame flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3">
      <a href="/" className="border-pf-ink text-4xl font-[800] tracking-tight hover:pf-mark-underline focus-visible:pf-aim sm:border-r-2 sm:pr-6">
        Stylesheaf
      </a>
      <a href="/install" className={NAV_LINK}>
        Install
      </a>
      <a href={GITHUB_URL} className={NAV_LINK}>
        GitHub
      </a>
      <SearchField />
    </nav>
  );
}

/** Proof's own frame: an inked sheet with a printer's marks. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="pf-paper pf-type min-h-screen px-6 py-8 md:px-12">
      <div className="mx-auto grid max-w-7xl gap-8">
        <div className="flex items-center justify-between">
          <Registration />
          <ColourBar />
          <Registration />
        </div>
        <NavBar />
        <div className="grid gap-8 md:grid-cols-[14rem_minmax(0,1fr)]">
          <ComponentList library={library} look={LIST_LOOK}>
            <p className="text-pf-mark/93 mt-8 w-fit -rotate-12 font-pf-hand text-2xl uppercase max-md:-rotate-3">nice coverage ({library.components.length}).</p>
          </ComponentList>
          <main className="grid min-w-0 content-start gap-8">{children}</main>
        </div>
        <div className="flex items-center justify-between">
          <Registration />
          <Registration />
        </div>
      </div>
    </div>
  );
}
