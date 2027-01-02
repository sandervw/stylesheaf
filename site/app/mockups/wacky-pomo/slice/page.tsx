import type { Metadata } from "next";
import { libraryBySlug } from "../../../../../core/catalog/index.ts";
import { Board } from "../../../../../registry/wacky-pomo/base-ui/board.tsx";
import { SliceSheet } from "../../slice-sheet.tsx";
import { COMPONENT_DEMOS } from "../catalog-demos.tsx";

export const metadata: Metadata = { title: "Wacky Pomo slice art", robots: { index: false, follow: false } };

const library = libraryBySlug("wacky-pomo");

/** Wacky Pomo's art for its slice of the home page. */
export default function WackyPomoSlice() {
  return (
    <SliceSheet
      demos={COMPONENT_DEMOS}
      papers={["text-wp-navy"]}
      ground="bg-wp-mint"
      plate="relative isolate -rotate-2 text-wp-navy"
      plateBacking={<Board outline="M0 8L100 0 97 92 3 100Z" className="text-wp-yellow" />}
      title="font-wp-display font-bold text-[168px]"
      label={
        <span className="relative isolate flex -rotate-3 items-end gap-6 px-14 pt-7 pb-6">
          <Board outline="M0 14L97 0 100 86 2.7 100Z" className="text-wp-yellow" />
          <span className="wp-display text-7xl">{library.name}</span>
          <span className="wp-text text-3xl text-wp-night">{library.era}</span>
        </span>
      }
    />
  );
}
