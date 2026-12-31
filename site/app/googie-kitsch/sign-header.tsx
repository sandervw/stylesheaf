import type { ReactNode } from "react";
import { Cutout } from "../../../registry/googie-kitsch/base-ui/cutout.tsx";
import { Rocket } from "../../../registry/googie-kitsch/base-ui/emblem.tsx";
import { Lettering } from "../../../registry/googie-kitsch/base-ui/lettering.tsx";

/** The library's own name, with a rocket flying off it. */
function LibraryName({ name }: { name: string }) {
  return (
    <div className="@container relative w-full">
      <h1 className="text-5xl leading-tight sm:text-8xl lg:text-[150px]">
        <Lettering>{name}</Lettering>
      </h1>
      {/* Beside a wrapped title, and under a one-line title. */}
      <Rocket className="absolute right-0 bottom-[8%] w-[38%] @min-[975px]:top-[50%] @min-[975px]:right-auto @min-[975px]:bottom-auto @min-[975px]:left-[560px] @min-[975px]:w-90" />
    </div>
  );
}

/** A page's opening sign; the library's own is taller, with a rocket. */
export function SignHeader({ name, summary, isLibrary = false, children }: { name: string; summary: ReactNode; isLibrary?: boolean; children?: ReactNode }) {
  const height = isLibrary ? "sm:pt-40 sm:pb-28" : "sm:pt-28 sm:pb-20";
  return (
    <header className={`relative isolate px-10 pt-24 pb-14 [--gk-burst-size:9rem] sm:px-[13%] ${height}`}>
      <Cutout shape="board" sky />
      <Cutout shape="kidney" className="top-[7%] left-[3%] h-[86%] w-[94%] text-gk-coral max-sm:hidden" />
      <span aria-hidden className="gk-pebble absolute inset-x-3 inset-y-4 -z-1 bg-gk-coral sm:hidden" />
      <div className="grid justify-items-start gap-6">
        {isLibrary ? (
          <LibraryName name={name} />
        ) : (
          <h1 className="text-5xl leading-tight sm:text-8xl">
            <Lettering>{name}</Lettering>
          </h1>
        )}
        <p className="gk-text text-xl text-gk-ink sm:max-w-[62%] sm:text-2xl">{summary}</p>
        {children}
      </div>
    </header>
  );
}
