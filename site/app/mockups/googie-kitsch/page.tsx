import type { Metadata } from "next";
import { componentTitle, libraryBySlug } from "../../../../core/catalog/index.ts";
import finalDark from "../../../../docs/mockups/googie-kitsch/final-dark.jpg";
import { Button } from "../../../../registry/googie-kitsch/base-ui/button.tsx";
import { Input } from "../../../../registry/googie-kitsch/base-ui/input.tsx";
import { Cutout } from "../../../../registry/googie-kitsch/base-ui/cutout.tsx";
import { Rocket } from "../../../../registry/googie-kitsch/base-ui/emblem.tsx";
import { Lettering } from "../../../../registry/googie-kitsch/base-ui/lettering.tsx";
import { GITHUB_URL } from "../../../lib/layout.shared.tsx";
import { COMPONENT_DEMOS } from "./component-demos.tsx";

export const metadata: Metadata = {
  title: "Googie Kitsch mock-ups",
  robots: { index: false, follow: false },
};

const LINK = "gk-text text-lg hover:text-gk-gold focus-visible:gk-box-ring";
const CAPTION = "Final dark: the picked image";

const library = libraryBySlug("googie-kitsch");

/** The direction the CEO picked, as an image. */
function ImageMockups() {
  return (
    <section aria-labelledby="image-mockups" className="grid gap-6">
      <h2 id="image-mockups" className="text-3xl">
        <Lettering>Image mock-ups: Final dark</Lettering>
      </h2>
      <figure className="grid max-w-md gap-3">
        <a href={finalDark.src} className="block focus-visible:gk-box-ring">
          <img src={finalDark.src} width={finalDark.width} height={finalDark.height} alt={CAPTION} loading="lazy" className="w-full" />
        </a>
        <figcaption className="gk-text">{CAPTION}</figcaption>
      </figure>
    </section>
  );
}

/** The top bar of the coded page. */
function NavBar() {
  return (
    <nav className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <span className="text-3xl"><Lettering>{library.name}</Lettering></span>
      <a className={LINK} href="#components">Docs</a>
      <a className={LINK} href="#components">Components</a>
      <a className={LINK} href={GITHUB_URL}>GitHub</a>
      <div className="w-full sm:ml-auto sm:w-72">
        <Input aria-label="Search" placeholder="Search..." />
      </div>
    </nav>
  );
}

/** The opening banner of the coded page. */
function Hero() {
  return (
    <header className="relative isolate px-10 pt-24 pb-14 [--gk-burst-size:9rem] sm:px-[13%] sm:pt-40 sm:pb-24">
      <Cutout shape="board" sky />
      <Cutout shape="kidney" className="top-[7%] left-[3%] h-[86%] w-[94%] text-gk-coral max-sm:hidden" />
      <span aria-hidden className="gk-pebble absolute inset-x-3 inset-y-4 -z-1 bg-gk-coral sm:hidden" />
      <div className="grid justify-items-start gap-6">
          <div className="@container relative w-full">
            <h1 className="text-5xl leading-tight sm:text-8xl lg:text-[150px]">
              <Lettering>Googie Kitsch</Lettering>
            </h1>
            {/* Beside a wrapped title, and under a one-line title. */}
            <Rocket className="absolute right-0 bottom-[8%] w-[38%] @min-[975px]:top-[50%] @min-[975px]:right-auto @min-[975px]:bottom-auto @min-[975px]:left-[560px] @min-[975px]:w-90" />
          </div>
          <p className="gk-text text-xl text-gk-ink sm:text-2xl">Build interfaces with Googie Kitsch.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Button size="lg" variant="secondary" className="max-sm:text-4xl">Get started</Button>
            <code className="bg-gk-ground px-5 py-3 text-base wrap-anywhere text-gk-paper">npx shadcn@latest add @stylesheaf/googie-kitsch-button</code>
          </div>
      </div>
    </header>
  );
}

/** The component list down the side. */
function SideBar() {
  return (
    <aside className="h-fit border-[2.5px] border-gk-edge bg-gk-turquoise p-6 text-gk-ink">
      <h2 className="mb-4 gk-text text-2xl">Components</h2>
      <ul className="grid gap-1.5">
        {library.components.map((component) => (
          <li key={component.name}>
            <a className={LINK} href={`#${component.name}`}>{componentTitle(component)}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** The coded page with every component in the catalog. */
function CodedMockup() {
  return (
    <section aria-label="Coded mock-up" className="grid grid-cols-1 gap-10">
      <NavBar />
      <Hero />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[15rem_minmax(0,1fr)]">
        <SideBar />
        <main id="components" className="grid grid-cols-1 content-start gap-14 sm:p-4 xl:grid-cols-2">
          {library.components.map((component) => (
            <section key={component.name} id={component.name} aria-labelledby={`${component.name}-heading`} className={`grid grid-cols-1 content-start gap-5 ${component.name === "button" ? "xl:col-span-2" : ""}`}>
              <h2 id={`${component.name}-heading`} className="text-3xl">
                <Lettering>{componentTitle(component)}</Lettering>
              </h2>
              <div className="grid grid-cols-1 justify-items-start">{COMPONENT_DEMOS[component.name]}</div>
            </section>
          ))}
        </main>
      </div>
      <footer className="flex flex-wrap justify-between gap-4 border-t-[2.5px] border-gk-edge py-5 gk-text text-lg">
        <span>{library.name}</span>
        <span>A React component library.</span>
      </footer>
    </section>
  );
}

/** Googie Kitsch's mock-ups: the picked image, then the coded page. */
export default function GoogieKitschMockups() {
  return (
    <div className="gk-ground grid min-h-screen grid-cols-1 gap-16 px-6 py-10 md:px-12">
      <ImageMockups />
      <CodedMockup />
    </div>
  );
}
