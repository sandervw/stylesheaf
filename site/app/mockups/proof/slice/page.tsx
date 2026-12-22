import type { Metadata } from "next";
import { libraryBySlug } from "../../../../../core/catalog/index.ts";
import { SliceSheet } from "../../slice-sheet.tsx";
import { COMPONENT_DEMOS } from "../component-demos.tsx";

export const metadata: Metadata = { title: "Proof slice art", robots: { index: false, follow: false } };

const library = libraryBySlug("proof");

/** Proof's art for its slice of the home page. */
export default function ProofSlice() {
  return (
    <div className="pf-type">
      <SliceSheet
        demos={COMPONENT_DEMOS}
        papers={[""]}
        ground="pf-paper"
        plate="pf-frame bg-pf-paper px-5 py-3"
        title="text-[158px] font-[800]"
        label={
          <span className="flex items-baseline gap-4 bg-pf-ink px-8 py-3 text-5xl font-[800] tracking-tight text-pf-paper">
            {library.name} <span className="text-3xl">{library.era}</span>
          </span>
        }
      />
    </div>
  );
}
