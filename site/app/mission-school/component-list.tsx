"use client";
import { usePathname } from "next/navigation";
import { componentTitle, libraryBySlug } from "../../../core/catalog/index.ts";

const library = libraryBySlug("mission-school");

/** The kraft strip of components; the open page's is bracketed in pencil. */
export function ComponentList() {
  const pathname = usePathname();
  return (
    <nav aria-label={library.name} className="ms-scrap ms-paper-kraft ms-tear-3 relative h-fit p-6 max-md:order-last [--ms-depth:12px]">
      <a href={`/${library.slug}`} className="ms-focus relative font-bold hover:ms-mark-underline">
        {library.name}
      </a>
      <ul className="mt-3 grid gap-1 max-md:grid-cols-2">
        {library.components.map((component) => {
          const address = `/${library.slug}/${component.name}`;
          return (
            <li key={component.name} className="flex">
              <a
                href={address}
                aria-current={pathname === address ? "page" : undefined}
                className="ms-focus relative flex items-center gap-0.5 py-0.5 hover:ms-mark-underline aria-[current=page]:-ml-[calc(0.44em+2px)] aria-[current=page]:font-bold aria-[current=page]:ms-mark-brackets"
              >
                {componentTitle(component)}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
