import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../mockups/wacky-pomo/library.css";
import { isLive, libraryBySlug } from "../../../core/catalog/index.ts";
import { Board, Wave } from "../../../registry/wacky-pomo/base-ui/board.tsx";
import { ComponentList, type ComponentListLook } from "../../components/component-list.tsx";
import { GITHUB_URL } from "../../lib/layout.shared.tsx";
import { BodyWall, TopWall } from "../mockups/wacky-pomo/ground.tsx";
import { SearchField } from "./search-field.tsx";

const library = libraryBySlug("wacky-pomo");
const LINK = "wp-label text-xl sm:text-2xl text-wp-navy/85 hover:text-wp-hot focus-visible:wp-box-ring";

/** A yellow tag over a leaning list; the open page's is pink. */
const LIST_LOOK: ComponentListLook = {
  frame: "z-10 grid h-fit gap-5 pt-4 max-md:order-last max-md:px-6",
  home: "w-fit -rotate-6 bg-wp-yellow px-5 py-2 wp-display text-[32px] whitespace-nowrap [clip-path:polygon(0_20%,97%_0,100%_80%,2.7%_100%)] hover:text-wp-hot focus-visible:wp-box-ring",
  list: "grid gap-2.5 pl-6 max-md:grid-cols-2 max-md:gap-x-4 [&>li:nth-child(3n+1)]:-rotate-1 [&>li:nth-child(3n)]:rotate-1",
  link: `${LINK} aria-[current=page]:text-wp-hot aria-[current=page]:underline aria-[current=page]:decoration-[0.1em] aria-[current=page]:underline-offset-[0.2em]`,
};

/** Search engines stay out until the library is live. */
export const metadata: Metadata = isLive(library) ? {} : { robots: { index: false, follow: false } };

/** The site's links across the top, on a grey board. */
function NavBar() {
  return (
    <nav aria-label="Site" className="relative isolate mx-3 flex flex-wrap items-center gap-x-9 gap-y-3 px-6 py-3 sm:mx-5 sm:px-8">
      <Board outline="M0 4.6L99.6 0 100 94 0.9 100Z" className="text-wp-grey" />
      <a href="/" className="mr-3 -rotate-2 wp-display text-5xl focus-visible:wp-box-ring sm:text-[56px]">
        Stylesheaf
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

/** Wacky Pomo's own frame: a painted wall between two waves. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div data-wp-ground className="min-h-screen overflow-x-clip bg-wp-mint">
      <div className="mx-auto max-w-7xl">
        <div className="relative isolate pt-3 pb-14">
          <TopWall />
          <NavBar />
        </div>
        <Wave className="relative z-10 -my-10" />
        <div className="relative isolate grid grid-cols-1 gap-10 pt-10 pb-20 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-4 md:pr-10">
          <BodyWall />
          <ComponentList library={library} look={LIST_LOOK} />
          <main className="relative isolate grid min-w-0 grid-cols-1 content-start gap-14 px-6 pt-10 pb-14 sm:px-10 md:pl-14">
            <Board outline="M5 0L100 1.2 97 100 0 99Z" className="text-wp-paper" />
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
