import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { componentTitle, libraryBySlug } from "../../../../core/catalog/index.ts";
import cutout from "../../../../docs/mockups/mission-school/cutout.jpg";
import cutoutComponents from "../../../../docs/mockups/mission-school/cutout-components.jpg";
import cutoutFaces from "../../../../docs/mockups/mission-school/cutout-faces.jpg";
import cutoutMarks from "../../../../docs/mockups/mission-school/cutout-marks.jpg";
import faceKit from "../../../../docs/mockups/mission-school/face-kit.jpg";
import { Button } from "../../../../registry/mission-school/base-ui/button.tsx";
import { Input } from "../../../../registry/mission-school/base-ui/input.tsx";
import { GITHUB_URL } from "../../../lib/layout.shared.tsx";
import { COMPONENT_DEMOS } from "./component-demos.tsx";

export const metadata: Metadata = {
  title: "Mission School mock-ups",
  robots: { index: false, follow: false },
};

const IMAGE_MOCKUPS: { image: StaticImageData; caption: string }[] = [
  { image: cutout, caption: "Cutout: the base look" },
  { image: cutoutMarks, caption: "Cutout: red-pencil marks" },
  { image: cutoutFaces, caption: "Cutout: with faces" },
  { image: cutoutComponents, caption: "Cutout: all twelve components" },
  { image: faceKit, caption: "Cutout: the face add-on" },
];

const library = libraryBySlug("mission-school");

/** The direction the CEO picked, as images. */
function ImageMockups() {
  return (
    <section aria-labelledby="image-mockups" className="grid gap-6">
      <h2 id="image-mockups" className="font-ms-hand text-4xl text-ms-bone">
        Image mock-ups: Cutout
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {IMAGE_MOCKUPS.map(({ image, caption }) => (
          <figure key={caption} className="ms-scrap ms-paper-bone relative grid gap-2 p-3">
            <a href={image.src} className="block ms-focus">
              <img src={image.src} width={image.width} height={image.height} alt={caption} loading="lazy" className="h-72 w-full object-cover object-top" />
            </a>
            <figcaption className="text-sm font-bold">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/** The top bar of the coded page. */
function NavBar() {
  return (
    <nav className="ms-scrap ms-paper-bone relative flex flex-wrap items-center gap-6 px-5 py-4 [--ms-depth:8px]">
      <span className="text-xl font-bold">{library.name}</span>
      <a href="#components" className="ms-focus hover:ms-mark-underline">Docs</a>
      <a href="#components" className="ms-focus hover:ms-mark-underline">Components</a>
      <a href={GITHUB_URL} className="ms-focus hover:ms-mark-underline">GitHub</a>
      <Input aria-label="Search" placeholder="Search..." className="ml-auto w-48" />
    </nav>
  );
}

/** The opening banner of the coded page. */
function Hero() {
  return (
    <header className="ms-scrap ms-paper-red ms-tear-2 relative grid gap-4 px-10 py-12 [--ms-depth:14px]">
      <h1 className="max-w-xl font-ms-hand text-6xl leading-none font-semibold">React components for real projects.</h1>
      <p className="max-w-xl">A small, practical component library, cut from paper and marked up in pencil.</p>
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="secondary" size="lg">
          Get started
        </Button>
        <code className="ms-scrap ms-paper-page relative px-4 py-2.5 text-sm [--ms-depth:4px]">
          npx shadcn@latest add @stylesheaf/mission-school-button
        </code>
      </div>
    </header>
  );
}

/** The component list down the side. */
function SideBar() {
  return (
    <aside className="ms-scrap ms-paper-kraft ms-tear-3 relative h-fit p-5 [--ms-depth:12px]">
      <h2 className="mb-3 font-bold">Components</h2>
      <ul className="grid gap-1.5 text-sm">
        {library.components.map((component) => (
          <li key={component.name}>
            <a href={`#${component.name}`} className="ms-focus hover:ms-mark-underline">{componentTitle(component)}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** The coded page with every component in the catalog. */
function CodedMockup() {
  return (
    <section aria-label="Coded mock-up" className="grid gap-8">
      <NavBar />
      <Hero />
      <div className="grid gap-8 md:grid-cols-[13rem_1fr]">
        <SideBar />
        <main id="components" className="ms-scrap ms-paper-bone relative grid gap-12 p-10 [--ms-depth:14px]">
          {library.components.map((component) => (
            <section key={component.name} id={component.name} aria-labelledby={`${component.name}-heading`} className="grid justify-items-start gap-4">
              <h2 id={`${component.name}-heading`} className="font-ms-hand text-3xl">
                {componentTitle(component)}
              </h2>
              {COMPONENT_DEMOS[component.name]}
            </section>
          ))}
        </main>
      </div>
      <footer className="ms-scrap ms-paper-bone relative flex justify-between px-5 py-3 text-sm">
        <span className="font-bold">{library.name}</span>
        <span>A React component library.</span>
      </footer>
    </section>
  );
}

/** Mission School's mock-ups: the picked images, then the coded page. */
export default function MissionSchoolMockups() {
  return (
    <div className="ms-table grid min-h-screen grid-cols-[minmax(0,1fr)] gap-16 px-6 py-10 font-ms-type text-ms-ink md:px-12">
      <ImageMockups />
      <CodedMockup />
    </div>
  );
}
