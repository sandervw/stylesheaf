import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../mockups/googie-kitsch/library.css";
import { isLive, libraryBySlug } from "../../../core/catalog/index.ts";
import { Lettering } from "../../../registry/googie-kitsch/base-ui/lettering.tsx";
import { ComponentList, type ComponentListLook } from "../../components/component-list.tsx";
import { GITHUB_URL } from "../../lib/layout.shared.tsx";
import { SearchField } from "./search-field.tsx";

const library = libraryBySlug("googie-kitsch");
const LINK = "gk-text text-lg hover:text-gk-gold focus-visible:gk-box-ring";

/** A turquoise board; the open page's component is underlined. */
const LIST_LOOK: ComponentListLook = {
  frame: "h-fit border-[2.5px] border-gk-edge bg-gk-turquoise p-6 text-gk-ink max-md:order-last",
  home: "gk-text text-2xl hover:gk-link focus-visible:gk-box-ring",
  list: "mt-4 grid gap-1.5 max-md:grid-cols-2",
  link: "gk-text text-lg hover:gk-link focus-visible:gk-box-ring aria-[current=page]:gk-link",
};

/** Search engines stay out until the library is live. */
export const metadata: Metadata = isLive(library) ? {} : { robots: { index: false, follow: false } };

/** The site's links across the top. */
function NavBar() {
  return (
    <nav aria-label="Site" className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <a href="/" className="text-3xl focus-visible:gk-box-ring">
        <Lettering>Stylesheaf</Lettering>
      </a>
      <a href="/install" className={LINK}>
        Install
      </a>
      <a href={GITHUB_URL} className={LINK}>
        GitHub
      </a>
      <SearchField />
    </nav>
  );
}

/** Googie Kitsch's own frame: signs on a plain dark night. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="gk-ground min-h-screen px-6 py-10 md:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10">
        <NavBar />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[15rem_minmax(0,1fr)]">
          <ComponentList library={library} look={LIST_LOOK} />
          <main className="grid min-w-0 grid-cols-1 content-start gap-14">{children}</main>
        </div>
      </div>
    </div>
  );
}
