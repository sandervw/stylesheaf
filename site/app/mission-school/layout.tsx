import type { ReactNode } from "react";
import "../mockups/mission-school/library.css";
import { GITHUB_URL } from "../../lib/layout.shared.tsx";
import { ComponentList } from "./component-list.tsx";
import { SearchSlip } from "./search-slip.tsx";

/** The bar of torn paper across the top. */
function NavBar() {
  return (
    <nav aria-label="Site" className="ms-scrap ms-paper-bone relative flex flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4 [--ms-depth:8px]">
      <a href="/" className="ms-focus relative font-ms-hand text-3xl leading-none">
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
          <ComponentList />
          <main className="grid min-w-0 content-start gap-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
