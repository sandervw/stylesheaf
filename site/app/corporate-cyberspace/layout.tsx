import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../mockups/corporate-cyberspace/library.css";
import { isLive, libraryBySlug } from "../../../core/catalog/index.ts";
import { Lettering } from "../../../registry/corporate-cyberspace/base-ui/lettering.tsx";
import { ComponentList, type ComponentListLook } from "../../components/component-list.tsx";
import { GITHUB_URL } from "../../lib/layout.shared.tsx";
import { SearchField } from "./search-field.tsx";

const library = libraryBySlug("corporate-cyberspace");
const LINK = "cc-label text-lg hover:cc-lit focus-visible:cc-ring";

/** A long black row; the open page's component is lit. */
const LIST_LOOK: ComponentListLook = {
  frame: "h-fit cc-row p-7 max-md:order-last",
  home: "cc-label text-xl font-bold hover:cc-lit focus-visible:cc-ring",
  list: "mt-4 grid gap-1.5 max-md:grid-cols-2",
  link: `${LINK} aria-[current=page]:cc-lit aria-[current=page]:font-bold`,
};

/** Search engines stay out until the library is live. */
export const metadata: Metadata = isLive(library) ? {} : { robots: { index: false, follow: false } };

/** The black row across the top. */
function NavBar() {
  return (
    <nav aria-label="Site" className="loop flex flex-wrap items-center gap-x-8 gap-y-4 cc-row px-6 py-4">
      <a href="/" className="text-3xl focus-visible:cc-ring">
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

/** Corporate Cyberspace's own frame: plates wired together on black. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="cc-ground min-h-screen px-6 py-10 lowercase md:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10">
        <NavBar />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[15rem_minmax(0,1fr)]">
          <ComponentList library={library} look={LIST_LOOK} />
          <main className="grid min-w-0 grid-cols-1 content-start gap-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
