import type { ReactNode } from "react";
import { Cutout } from "../../../registry/googie-kitsch/base-ui/cutout.tsx";
import { Rocket } from "../../../registry/googie-kitsch/base-ui/emblem.tsx";
import { Lettering } from "../../../registry/googie-kitsch/base-ui/lettering.tsx";

/** A page's opening sign; the library's own adds a rocket. */
export function SignHeader({ name, summary, isLibrary = false, children }: { name: string; summary: ReactNode; isLibrary?: boolean; children?: ReactNode }) {
  return (
    <header className="relative isolate px-10 py-12 [--gk-burst-size:6rem] sm:px-[10%] sm:py-14">
      <Cutout shape="board" sky />
      <Cutout shape="kidney" className="top-[7%] left-[3%] h-[86%] w-[94%] text-gk-coral max-sm:hidden" />
      <span aria-hidden className="gk-pebble absolute inset-x-3 inset-y-4 -z-1 bg-gk-coral sm:hidden" />
      <div className="grid justify-items-start gap-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <h1 className={`text-5xl leading-tight ${isLibrary ? "sm:text-7xl" : "sm:text-6xl"}`}>
            <Lettering>{name}</Lettering>
          </h1>
          {isLibrary && <Rocket className="w-32 sm:w-44" />}
        </div>
        <p className="gk-text text-lg text-gk-ink sm:max-w-[70%] sm:text-xl">{summary}</p>
        {children}
      </div>
    </header>
  );
}
