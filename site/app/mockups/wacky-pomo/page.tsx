import type { Metadata } from "next";
import { componentTitle, libraryBySlug } from "../../../../core/catalog/index.ts";
import pageElevation from "../../../../docs/mockups/wacky-pomo/page-elevation.jpg";
import { Board, Wave } from "../../../../registry/wacky-pomo/base-ui/board.tsx";
import { Button } from "../../../../registry/wacky-pomo/base-ui/button.tsx";
import { Input } from "../../../../registry/wacky-pomo/base-ui/input.tsx";
import { Lettering } from "../../../../registry/wacky-pomo/base-ui/lettering.tsx";
import { GITHUB_URL } from "../../../lib/layout.shared.tsx";
import { AccordionDemo, AlertDemo, BadgeDemo, ButtonDemo, CardDemo, DialogDemo, FormDemo, TabsDemo, TooltipDemo } from "./component-demos.tsx";
import { BodyWall, TopWall } from "./ground.tsx";

export const metadata: Metadata = {
  title: "Wacky Pomo mock-ups",
  robots: { index: false, follow: false },
};

const LINK = "wp-label text-[25px] text-wp-navy/85 hover:text-wp-hot focus-visible:wp-box-ring";
const CAPTION = "Page elevation: the picked image";

const library = libraryBySlug("wacky-pomo");

/** The direction the CEO picked, as an image. */
function ImageMockups() {
  return (
    <section aria-labelledby="image-mockups" className="mx-auto grid w-full max-w-[1152px] gap-6 px-6 py-10">
      <h2 id="image-mockups" className="wp-display text-4xl">Image mock-ups: Page elevation</h2>
      <figure className="grid max-w-md gap-3">
        <a href={pageElevation.src} className="block focus-visible:wp-box-ring">
          <img src={pageElevation.src} width={pageElevation.width} height={pageElevation.height} alt={CAPTION} loading="lazy" className="w-full" />
        </a>
        <figcaption className="wp-text text-wp-navy">{CAPTION}</figcaption>
      </figure>
    </section>
  );
}

/** The grey top bar. */
function NavBar() {
  return (
    <nav className="relative isolate mx-5 flex flex-wrap items-center gap-x-9 gap-y-3 px-8 py-2">
      <Board outline="M0 4.6L99.6 0 100 94 0.9 100Z" className="text-wp-grey" />
      <span className="mr-4 -rotate-2 wp-display text-[62px]"><Lettering>{library.name}</Lettering></span>
      <a className={LINK} href="#components">Docs</a>
      <a className={LINK} href="#components">Components</a>
      <a className={LINK} href={GITHUB_URL}>GitHub</a>
      <div className="relative w-full sm:ml-auto sm:w-52">
        <Input aria-label="Search" placeholder="Search..." className="h-9 border-0! pr-10 text-lg" />
        <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-wp-night">
          <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M15 15l5.5 5.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      </div>
    </nav>
  );
}

/** The leaning yellow banner. */
function Hero() {
  return (
    <header className="relative isolate mt-3 mr-[18%] ml-[12.6%] grid gap-4 pt-6 pr-10 pb-12 pl-10">
      <Board outline="M0 0L100 14.6 93.7 89.4 7.5 100Z" className="text-wp-yellow" />
      <h1 className="-rotate-2 wp-display text-[124px] leading-none"><Lettering>{library.name}</Lettering></h1>
      <p className="pl-14 wp-text text-[32px] font-bold text-wp-night">A playful React component library.</p>
      <div className="flex flex-wrap items-center gap-9 pl-8">
        <Button size="lg" className="-rotate-2">Get started</Button>
        <code className="relative isolate -rotate-1 px-4 py-2.5 font-[family-name:var(--font-wp-code)] text-xl text-wp-white">
          <Board outline="M0 13L99.5 0 100 84 0.5 100Z" className="text-wp-night" />
          npx shadcn add @stylesheaf/button
        </code>
      </div>
    </header>
  );
}

/** The component list down the side. */
function SideBar() {
  return (
    <aside className="z-10 grid h-fit gap-6 pt-6 pl-3">
      <h2 className="relative isolate w-fit -rotate-6 px-5 py-2 wp-display text-[38px]">
        <Board outline="M0 20L97 0 100 80 2.7 100Z" className="text-wp-yellow" />
        Components
      </h2>
      <ul className="grid gap-3 pl-9">
        {library.components.map((component, place) => (
          <li key={component.name} style={{ rotate: `${(place % 3) - 1}deg` }}>
            <a className={LINK} href={`#${component.name}`}>{componentTitle(component)}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** The paper board that holds every component. */
function Components() {
  return (
    <main id="components" className="relative isolate grid content-start gap-7 pt-11 pb-14 pl-2.5">
      <Board outline="M12.2 0L100 1.9 89.3 100 0 100Z" className="-left-12 text-wp-paper" />
      <div className="grid gap-3 pl-22">
        <h2 className="-rotate-3 wp-display text-[58px]"><Lettering>Components in action</Lettering></h2>
        <p className="wp-text text-[23px] font-medium text-wp-night">Real examples of {library.name} components working together.</p>
      </div>
      <div className="pl-18"><ButtonDemo /></div>
      <div className="grid grid-cols-1 gap-x-3 gap-y-6 pr-10 lg:grid-cols-[23.5rem_minmax(0,1fr)]">
        <div className="grid content-start gap-4">
          <CardDemo />
          <BadgeDemo />
          <AlertDemo />
          <TabsDemo />
        </div>
        <div className="grid content-start gap-4">
          <FormDemo />
          <AccordionDemo />
        </div>
      </div>
      <div className="relative z-20 -mt-10 flex flex-wrap items-end gap-x-28 gap-y-8 pl-2">
        <TooltipDemo />
        <DialogDemo />
      </div>
    </main>
  );
}

/** The coded page with every component in the catalog. */
function CodedMockup() {
  return (
    <section aria-label="Coded mock-up" className="mx-auto w-full max-w-[1152px] overflow-x-clip bg-wp-mint">
      <div className="relative isolate pt-2 pb-2">
        <TopWall />
        <NavBar />
        <Hero />
      </div>
      <Wave className="relative z-10 -my-10" />
      <div className="relative isolate grid grid-cols-1 md:grid-cols-[13rem_minmax(0,1fr)_7.5rem]">
        <BodyWall />
        <SideBar />
        <Components />
      </div>
      <Wave className="relative z-10 -my-10 -scale-x-100" />
      <footer className="flex flex-wrap items-center gap-x-24 gap-y-3 bg-wp-grey px-10 pt-8 pb-5">
        <span className="-rotate-2 wp-display text-[40px]"><Lettering>{library.name}</Lettering></span>
        <span className="wp-text text-xl font-medium text-wp-night">A React component library.</span>
        <span className="ml-auto flex gap-12">
          <a className={LINK} href="#components">Docs</a>
          <a className={LINK} href="#components">Components</a>
          <a className={LINK} href={GITHUB_URL}>GitHub</a>
        </span>
      </footer>
    </section>
  );
}

/** Wacky Pomo's mock-ups: the picked image, then the coded page. */
export default function WackyPomoMockups() {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-wp-paper">
      <ImageMockups />
      <CodedMockup />
    </div>
  );
}
