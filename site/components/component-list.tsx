"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { componentTitle, type Library } from "../../core/catalog/index.ts";

/** The classes that dress the list as its library. */
export interface ComponentListLook {
  frame: string;
  home: string;
  list: string;
  link: string;
}

/** A library's components down the side; the open page's is marked. */
export function ComponentList({ library, look, children }: { library: Library; look: ComponentListLook; children?: ReactNode }) {
  const pathname = usePathname();
  return (
    <nav aria-label={library.name} className={look.frame}>
      <a href={`/${library.slug}`} className={look.home}>
        {library.name}
      </a>
      <ul className={look.list}>
        {library.components.map((component) => {
          const address = `/${library.slug}/${component.name}`;
          return (
            <li key={component.name} className="flex">
              <a href={address} aria-current={pathname === address ? "page" : undefined} className={look.link}>
                {componentTitle(component)}
              </a>
            </li>
          );
        })}
      </ul>
      {children}
    </nav>
  );
}
