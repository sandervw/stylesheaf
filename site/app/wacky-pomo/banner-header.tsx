import type { ReactNode } from "react";
import { Board } from "../../../registry/wacky-pomo/base-ui/board.tsx";

/** A page's opening banner: a leaning yellow board; the library's is bigger. */
export function BannerHeader({ name, summary, isLibrary = false, children }: { name: string; summary: ReactNode; isLibrary?: boolean; children?: ReactNode }) {
  return (
    <header className="relative isolate grid justify-items-start gap-4 px-7 pt-6 pb-10 sm:mr-[8%] sm:px-10">
      <Board outline="M0 0L100 8 96 92 4 100Z" className="text-wp-yellow" />
      <h1 className={`-rotate-2 wp-display leading-none ${isLibrary ? "text-6xl sm:text-[104px]" : "text-5xl sm:text-7xl"}`}>{name}</h1>
      <p className="wp-text text-xl font-bold text-wp-night sm:pl-10 sm:text-2xl">{summary}</p>
      {children}
    </header>
  );
}
