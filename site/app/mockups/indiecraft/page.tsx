import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { componentTitle, libraryBySlug } from "../../../../core/catalog/index.ts";
import claySheet from "../../../../docs/mockups/indiecraft/clay.jpg";
import { Button } from "../../../../registry/indiecraft/base-ui/button.tsx";
import { Clay } from "../../../../registry/indiecraft/base-ui/clay.tsx";
import { Input } from "../../../../registry/indiecraft/base-ui/input.tsx";
import { GITHUB_URL } from "../../../lib/layout.shared.tsx";
import { COMPONENT_DEMOS } from "./component-demos.tsx";

export const metadata: Metadata = {
  title: "Indiecraft mock-ups",
  robots: { index: false, follow: false },
};

const IMAGE_MOCKUPS: { image: StaticImageData; caption: string }[] = [
  { image: claySheet, caption: "Clay: all twelve components" },
];

const SLAB = "ic-ground ic-ink relative isolate";
const LINK = "leading-[1.7] hover:ic-anchor focus-visible:ic-anchor";

const library = libraryBySlug("indiecraft");

/** The direction the CEO picked, as images. */
function ImageMockups() {
  return (
    <section aria-labelledby="image-mockups" className="grid gap-6">
      <h2 id="image-mockups" className="ic-ink text-3xl">
        Image mock-ups: Clay
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {IMAGE_MOCKUPS.map(({ image, caption }) => (
          <figure key={caption} className={`${SLAB} grid gap-3 rounded-[36px] p-6`}>
            <Clay size="lg" />
            <a href={image.src} className="block rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ic-black">
              <img src={image.src} width={image.width} height={image.height} alt={caption} loading="lazy" className="h-72 w-full rounded-2xl object-cover object-top" />
            </a>
            <figcaption className="text-lg">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/** The top bar of the coded page. */
function NavBar() {
  return (
    <nav className={`${SLAB} flex flex-wrap items-center gap-x-8 gap-y-4 rounded-[40px] px-9 py-5 text-xl`}>
      <Clay size="md" />
      <span className="ic-heading ic-rolled text-4xl">{library.name}</span>
      <a className={LINK} href="#components">Docs</a>
      <a className={LINK} href="#components">Components</a>
      <a className={LINK} href={GITHUB_URL}>GitHub</a>
      <div className="w-full sm:ml-auto sm:w-64">
        <Input aria-label="Search" placeholder="Search..." />
      </div>
    </nav>
  );
}

/** The opening banner of the coded page. */
function Hero() {
  return (
    <header className={`${SLAB} grid justify-items-start gap-5 rounded-[52px] px-6 py-12 sm:px-14`}>
      <Clay size="lg" />
      <h1 className="ic-heading ic-rolled text-5xl sm:text-6xl">Build interfaces with Indiecraft.</h1>
      <p className="ic-stamp max-w-2xl text-2xl">A soft, practical React component library.</p>
      <div className="flex flex-wrap items-center gap-5">
        <Button size="lg" className="max-sm:px-7">Get started</Button>
        <code className="ic-stamp text-xl">npx shadcn@latest add @stylesheaf/indiecraft-button</code>
      </div>
    </header>
  );
}

/** The component list down the side. */
function SideBar() {
  return (
    <aside className={`${SLAB} h-fit rounded-[40px] p-8`}>
      <Clay size="lg" />
      <h2 className="mb-4 text-2xl">Components</h2>
      <ul className="grid gap-1 text-lg">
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
        <main id="components" className="grid grid-cols-1 content-start gap-12 sm:p-4 xl:grid-cols-2">
          {library.components.map((component) => (
            <section key={component.name} id={component.name} aria-labelledby={`${component.name}-heading`} className={`grid grid-cols-1 content-start gap-4 ${component.name === "button" ? "xl:col-span-2" : ""}`}>
              <h2 id={`${component.name}-heading`} className="ic-ink text-2xl">
                {componentTitle(component)}
              </h2>
              <div className="grid grid-cols-1 justify-items-start">{COMPONENT_DEMOS[component.name]}</div>
            </section>
          ))}
        </main>
      </div>
      <footer className={`${SLAB} flex justify-between rounded-[30px] px-8 py-4 text-lg`}>
        <Clay size="sm" />
        <span>{library.name}</span>
        <span>A React component library.</span>
      </footer>
    </section>
  );
}

/** Indiecraft's mock-ups: the picked images, then the coded page. */
export default function IndiecraftMockups() {
  return (
    <div className="ic-paper grid min-h-screen grid-cols-1 gap-16 px-6 py-10 md:px-12">
      <ImageMockups />
      <CodedMockup />
    </div>
  );
}
