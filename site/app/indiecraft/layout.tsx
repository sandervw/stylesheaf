import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../mockups/indiecraft/library.css";
import { isLive, libraryBySlug } from "../../../core/catalog/index.ts";
import { Clay } from "../../../registry/indiecraft/base-ui/clay.tsx";
import { ComponentList, type ComponentListLook } from "../../components/component-list.tsx";
import { GITHUB_URL } from "../../lib/layout.shared.tsx";
import { SearchDish } from "./search-dish.tsx";

const library = libraryBySlug("indiecraft");
const LINK = "rounded-md leading-[1.7] outline-none hover:ic-link focus-visible:ic-focus";

/** A slab of clay; the open page's component is underlined. */
const LIST_LOOK: ComponentListLook = {
  frame: "ic-ground ic-ink relative isolate h-fit rounded-[40px] p-8 max-md:order-last",
  home: `text-2xl ${LINK}`,
  list: "mt-3 grid gap-1 text-lg max-md:grid-cols-2",
  link: `${LINK} aria-[current=page]:ic-link`,
};

/** Search engines stay out until the library is live. */
export const metadata: Metadata = isLive(library) ? {} : { robots: { index: false, follow: false } };

/** The clay bar across the top. */
function NavBar() {
  return (
    <nav aria-label="Site" className="ic-ground ic-ink relative isolate flex flex-wrap items-center gap-x-8 gap-y-4 rounded-[40px] px-9 py-5 text-xl">
      <Clay size="md" />
      <a href="/" className="rounded-md outline-none focus-visible:ic-focus">
        <span className="ic-heading ic-rolled text-4xl">Stylesheaf</span>
      </a>
      <a href="/install" className={LINK}>
        Install
      </a>
      <a href={GITHUB_URL} className={LINK}>
        GitHub
      </a>
      <SearchDish />
    </nav>
  );
}

/** Indiecraft's own frame: clay slabs on pink paper. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="ic-paper min-h-screen px-6 py-10 md:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10">
        <NavBar />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[15rem_minmax(0,1fr)]">
          <ComponentList library={library} look={LIST_LOOK}>
            <Clay size="lg" />
          </ComponentList>
          <main className="grid min-w-0 grid-cols-1 content-start gap-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
