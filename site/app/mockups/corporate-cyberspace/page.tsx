import type { Metadata } from "next";
import { componentTitle, libraryBySlug } from "../../../../core/catalog/index.ts";
import filmBlocks from "../../../../docs/mockups/corporate-cyberspace/film-blocks.jpg";
import { Button } from "../../../../registry/corporate-cyberspace/base-ui/button.tsx";
import { Input } from "../../../../registry/corporate-cyberspace/base-ui/input.tsx";
import { Lettering } from "../../../../registry/corporate-cyberspace/base-ui/lettering.tsx";
import { GITHUB_URL } from "../../../lib/layout.shared.tsx";
import { COMPONENT_DEMOS } from "./component-demos.tsx";
import { MotionBench } from "./motion-bench.tsx";

export const metadata: Metadata = {
  title: "Corporate Cyberspace mock-ups",
  robots: { index: false, follow: false },
};

const LINK = "cc-label text-lg hover:cc-lit focus-visible:cc-ring";
const CAPTION = "Film-blocks: the picked image";

const library = libraryBySlug("corporate-cyberspace");

/** The direction the CEO picked, as an image. */
function ImageMockups() {
  return (
    <section aria-labelledby="image-mockups" className="grid gap-6">
      <h2 id="image-mockups" className="text-3xl">
        <Lettering>Image mock-ups: Film-blocks</Lettering>
      </h2>
      <figure className="grid max-w-md gap-3 cc-row p-3">
        <a href={filmBlocks.src} className="block focus-visible:cc-ring">
          <img src={filmBlocks.src} width={filmBlocks.width} height={filmBlocks.height} alt={CAPTION} loading="lazy" className="h-72 w-full rounded object-cover object-top" />
        </a>
        <figcaption className="cc-label">{CAPTION}</figcaption>
      </figure>
    </section>
  );
}

/** The top bar of the coded page. */
function NavBar() {
  return (
    <nav className="loop flex flex-wrap items-center gap-x-8 gap-y-4 cc-row px-6 py-4">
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
    <header className="loop">
      <div className="cc-card pb-3">
        <div className="cc-cap grid justify-items-start gap-6 px-10 py-14 sm:px-24">
          <h1 className="text-4xl leading-tight sm:text-7xl lg:text-8xl">
            <Lettering trail="both">Corporate Cyberspace</Lettering>
          </h1>
          <p className="max-w-[62%] cc-text text-base leading-relaxed sm:text-xl">Build interfaces with Corporate Cyberspace.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Button size="lg" className="max-sm:px-6 max-sm:text-4xl">Get started</Button>
            <code className="cc-row wrap-anywhere px-5 py-3 cc-label text-lg">npx shadcn@latest add @stylesheaf/corporate-cyberspace-button</code>
          </div>
        </div>
      </div>
    </header>
  );
}

/** The component list down the side. */
function SideBar() {
  return (
    <aside className="h-fit cc-row p-7">
      <h2 className="mb-4 cc-label text-xl font-bold">Components</h2>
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
      <footer className="flex justify-between cc-row px-6 py-4 cc-label text-lg">
        <span>{library.name}</span>
        <span>A React component library.</span>
      </footer>
    </section>
  );
}

/** Corporate Cyberspace's mock-ups: motion, the coded page, the image. */
export default function CorporateCyberspaceMockups() {
  return (
    <div className="cc-ground grid min-h-screen grid-cols-1 gap-16 px-6 py-10 lowercase md:px-12">
      <MotionBench />
      <CodedMockup />
      <ImageMockups />
    </div>
  );
}
