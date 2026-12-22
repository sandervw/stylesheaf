import type { ReactNode } from "react";
import "../mockups/mission-school/library.css";
import { libraryBySlug } from "../../../core/catalog/index.ts";
import { ComponentList, type ComponentListLook } from "../../components/component-list.tsx";
import { GITHUB_URL } from "../../lib/layout.shared.tsx";
import { SearchSlip } from "./search-slip.tsx";

const library = libraryBySlug("mission-school");

/** A kraft strip; the open page's component is bracketed in pencil. */
const LIST_LOOK: ComponentListLook = {
  frame: "ms-scrap ms-paper-kraft ms-tear-3 relative h-fit p-6 max-md:order-last [--ms-depth:12px]",
  home: "ms-focus relative font-bold hover:ms-mark-underline",
  list: "mt-3 grid gap-1 max-md:grid-cols-2",
  link: "ms-focus relative flex items-center gap-0.5 py-0.5 hover:ms-mark-underline aria-[current=page]:-ml-[calc(0.44em+2px)] aria-[current=page]:font-bold aria-[current=page]:ms-mark-brackets",
};

/** The bar of torn paper across the top. */
function NavBar() {
  return (
    <nav aria-label="Site" className="ms-scrap ms-paper-bone relative flex flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4 [--ms-depth:8px]">
      <a href="/" className="ms-focus relative font-ms-hand text-3xl leading-none hover:ms-mark-underline">
        Stylesheaf
      </a>
      <a href="/install" className="ms-focus relative hover:ms-mark-underline">
        Install
      </a>
      <a href={GITHUB_URL} className="ms-focus relative hover:ms-mark-underline">
        GitHub
      </a>
      <SearchSlip />
    </nav>
  );
}

/** Mission School's own frame: paper scraps on its dark table. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="ms-table min-h-screen px-4 py-6 font-ms-type text-ms-ink md:px-10">
      <div className="mx-auto grid max-w-7xl gap-8">
        <NavBar />
        <div className="grid gap-8 md:grid-cols-[13rem_minmax(0,1fr)]">
          <ComponentList library={library} look={LIST_LOOK} />
          <main className="grid min-w-0 content-start gap-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
