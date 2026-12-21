import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { libraryBySlug } from "../../../../core/catalog/index.ts";
import proofComponents from "../../../../docs/mockups/proof/proof-components.jpg";
import proofPage from "../../../../docs/mockups/proof/proof-page.jpg";
import { Button } from "../../../../registry/proof/base-ui/button.tsx";
import { Input } from "../../../../registry/proof/base-ui/input.tsx";
import { COMPONENT_DEMOS } from "./component-demos.tsx";

export const metadata: Metadata = {
  title: "Proof mock-ups",
  robots: { index: false, follow: false },
};

const IMAGE_MOCKUPS: { image: StaticImageData; caption: string }[] = [
  { image: proofPage, caption: "Press: the base look" },
  { image: proofComponents, caption: "Press: all twelve components" },
];

const GREYS = [0.06, 0.14, 0.24, 0.36, 0.5, 0.64, 0.8, 0.95];

const library = libraryBySlug("proof");

/** Capitalize a catalog name for a heading. */
function title(name: string): string {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** A printer's registration target. */
function Registration() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-6 text-pf-ink">
      <circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M12 0v24M0 12h24" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

/** A printer's grey step bar. */
function ColourBar() {
  return (
    <div aria-hidden className="flex border border-pf-ink/60">
      {GREYS.map((grey) => (
        <span key={grey} className="h-3 w-5" style={{ background: `rgb(27 24 21 / ${grey})` }} />
      ))}
    </div>
  );
}

/** The direction the CEO picked, as images. */
function ImageMockups() {
  return (
    <section aria-labelledby="image-mockups" className="grid gap-6">
      <h2 id="image-mockups" className="pf-label text-2xl">
        Image mock-ups: Press
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {IMAGE_MOCKUPS.map(({ image, caption }) => (
          <figure key={caption} className="pf-frame grid gap-2 p-3">
            <a href={image.src}>
              <img src={image.src} width={image.width} height={image.height} alt={caption} loading="lazy" className="h-72 w-full object-cover object-top" />
            </a>
            <figcaption className="pf-label text-xs">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/** The top bar of the coded page. */
function NavBar() {
  return (
    <nav className="pf-frame flex flex-wrap items-center gap-6 px-5 py-3">
      <span className="border-r-2 border-pf-ink pr-6 text-4xl font-[800] tracking-tight">{library.name}</span>
      <a className="pf-label text-[17px]" href="#components">Docs</a>
      <a className="pf-label text-[17px]" href="#components">Components</a>
      <a className="pf-label text-[17px]" href="https://github.com/sandervw/stylesheaf">GitHub</a>
      <Input aria-label="Search" placeholder="Search..." className="ml-auto h-9 w-52" />
    </nav>
  );
}

/** The opening banner of the coded page. */
function Hero() {
  return (
    <header className="pf-frame pf-crop relative grid gap-4 px-6 py-10 sm:px-10">
      <h1 className="text-5xl leading-none sm:text-6xl font-[800] tracking-tight">Build interfaces with Proof.</h1>
      <p className="pf-label max-w-2xl text-xl tracking-[0.07em]">A bold, practical React component library.</p>
      <div className="flex flex-wrap items-center gap-4">
        <Button size="lg">Get started</Button>
        <code className="pf-frame flex min-h-14 items-center px-6 py-2 text-base sm:text-lg">npx shadcn@latest add @stylesheaf/proof-button</code>
      </div>
      <p className="pf-pencil absolute top-12 right-10 hidden xl:flex -rotate-12 gap-2 font-pf-hand text-2xl leading-7 uppercase">
        <span aria-hidden className="pf-mark-arrow" />
        <span>
          clear
          <br />
          and short.
        </span>
      </p>
    </header>
  );
}

/** The component list down the side. */
function SideBar() {
  return (
    <aside className="pf-frame relative h-fit p-5">
      <h2 className="pf-label pf-rule relative mb-5 pb-3 text-xl">Components</h2>
      <ol className="grid gap-3.5 text-[17px]">
        {library.components.map((component, place) => (
          <li key={component.name} className="pf-label">
            <a href={`#${component.name}`}>
              {String(place + 1).padStart(2, "0")}. {title(component.name)}
            </a>
          </li>
        ))}
      </ol>
      <p className="pf-pencil mt-8 w-fit -rotate-12 max-md:-rotate-3 font-pf-hand text-2xl uppercase">nice coverage ({library.components.length}).</p>
    </aside>
  );
}

/** The coded page with every component in the catalog. */
function CodedMockup() {
  return (
    <section aria-label="Coded mock-up" className="grid gap-8">
      <div className="flex items-center justify-between">
        <Registration />
        <ColourBar />
        <Registration />
      </div>
      <NavBar />
      <Hero />
      <div className="grid gap-8 md:grid-cols-[14rem_minmax(0,1fr)]">
        <SideBar />
        <main id="components" className="pf-frame relative grid grid-cols-1 gap-12 p-4 sm:p-8 xl:grid-cols-2">
          {library.components.map((component) => (
            <section key={component.name} id={component.name} aria-labelledby={`${component.name}-heading`} className={`grid content-start gap-4 ${component.name === "button" ? "xl:col-span-2" : ""}`}>
              <h2 id={`${component.name}-heading`} className="pf-label text-xl">
                {title(component.name)}
              </h2>
              <div className="pf-crop relative grid justify-items-start p-3">{COMPONENT_DEMOS[component.name]}</div>
            </section>
          ))}
        </main>
      </div>
      <footer className="pf-frame flex justify-between px-5 py-3 text-sm">
        <span className="font-bold">{library.name}</span>
        <span className="pf-label">A React component library.</span>
      </footer>
      <div className="flex items-center justify-between">
        <Registration />
        <Registration />
      </div>
    </section>
  );
}

/** Proof's mock-ups: the picked images, then the coded page. */
export default function ProofMockups() {
  return (
    <div className="pf-paper pf-type grid min-h-screen gap-16 px-6 py-10 md:px-12">
      <ImageMockups />
      <CodedMockup />
    </div>
  );
}
