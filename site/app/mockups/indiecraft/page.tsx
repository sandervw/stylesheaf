import type { Metadata } from "next";
import { componentTitle, libraryBySlug } from "../../../../core/catalog/index.ts";
import claySheet from "../../../../docs/mockups/indiecraft/clay.jpg";
import { Button } from "../../../../registry/indiecraft/base-ui/button.tsx";
import { Clay } from "../../../../registry/indiecraft/base-ui/clay.tsx";
import { Input } from "../../../../registry/indiecraft/base-ui/input.tsx";
import { COMPONENT_DEMOS } from "./component-demos.tsx";

export const metadata: Metadata = {
  title: "Indiecraft mock-ups",
  robots: { index: false, follow: false },
};

const LINK = "rounded-md leading-[1.7] outline-none hover:ic-link focus-visible:ic-focus";

const library = libraryBySlug("indiecraft");
const shown = library.components.filter((component) => component.name in COMPONENT_DEMOS);

/** The direction the CEO picked, as an image. */
function ImageMockup() {
  return (
    <figure className="ic-ground ic-ink relative isolate grid w-full max-w-sm gap-3 rounded-[36px] p-6">
      <Clay size="lg" />
      <a href={claySheet.src} className="block rounded-2xl outline-none focus-visible:ic-focus">
        <img src={claySheet.src} width={claySheet.width} height={claySheet.height} alt="Clay: all twelve components" loading="lazy" className="h-56 w-full rounded-2xl object-cover object-top" />
      </a>
      <figcaption className="text-lg">Image mock-up: Clay</figcaption>
    </figure>
  );
}

/** The top bar of the coded page. */
function NavBar() {
  return (
    <nav className="ic-ground ic-ink relative isolate flex flex-wrap items-center gap-x-8 gap-y-4 rounded-[40px] px-9 py-5 text-xl">
      <Clay size="md" />
      <span className="ic-heading ic-rolled text-4xl">{library.name}</span>
      <a className={LINK} href="#components">Docs</a>
      <a className={LINK} href="#components">Components</a>
      <a className={LINK} href="https://github.com/sandervw/stylesheaf">GitHub</a>
      <div className="w-full sm:ml-auto sm:w-64">
        <Input aria-label="Search" placeholder="Search..." />
      </div>
    </nav>
  );
}

/** The opening banner of the coded page. */
function Hero() {
  return (
    <header className="ic-ground ic-stamp relative isolate grid justify-items-start gap-6 rounded-[52px] px-8 py-12 sm:px-14">
      <Clay size="lg" />
      <h1 className="ic-heading ic-rolled text-5xl sm:text-7xl">Squash something together.</h1>
      <p className="max-w-2xl text-2xl">Buttons you can leave a thumbprint in. Press anywhere on the clay.</p>
      <div className="flex flex-wrap items-center gap-5">
        <Button size="lg">Get started</Button>
        <code className="font-ic-stamp text-xl">npx shadcn@latest add @stylesheaf/indiecraft-button</code>
      </div>
    </header>
  );
}

/** Indiecraft's mock-ups: the picked image, then every component in code. */
export default function IndiecraftMockups() {
  return (
    <div className="ic-paper grid min-h-screen grid-cols-1 gap-12 px-6 pt-10 pb-48 md:px-14">
      <ImageMockup />
      <NavBar />
      <Hero />
      <main id="components" className="grid grid-cols-1 gap-14 xl:grid-cols-2">
        {shown.map((component) => (
          <section key={component.name} id={component.name} aria-labelledby={`${component.name}-heading`} className="grid grid-cols-1 content-start gap-5">
            <h2 id={`${component.name}-heading`} className="ic-ink text-2xl">
              {componentTitle(component)}
            </h2>
            <div className="grid grid-cols-1 justify-items-start">{COMPONENT_DEMOS[component.name]}</div>
          </section>
        ))}
      </main>
    </div>
  );
}
