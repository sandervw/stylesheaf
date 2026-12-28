import type { ReactNode } from "react";
import { Lettering } from "../../../registry/corporate-cyberspace/base-ui/lettering.tsx";

/** A page's opening plate: its name on film, and what follows below. */
export function FilmHeader({ name, summary, children }: { name: string; summary: ReactNode; children?: ReactNode }) {
  return (
    <header className="cc-card pb-3">
      <div className="cc-cap grid gap-5 px-8 py-12 sm:px-14">
        <h1 className="text-4xl leading-tight sm:text-6xl">
          <Lettering trail="far">{name}</Lettering>
        </h1>
        <p className="max-w-[62%] cc-text text-base leading-relaxed sm:text-lg">{summary}</p>
      </div>
      {children}
    </header>
  );
}
