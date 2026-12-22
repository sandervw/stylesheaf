import type { Metadata } from "next";
import { libraryBySlug } from "../../../../../core/catalog/index.ts";
import { SliceSheet } from "../../slice-sheet.tsx";
import { COMPONENT_DEMOS } from "../component-demos.tsx";

export const metadata: Metadata = { title: "Mission School slice art", robots: { index: false, follow: false } };

const PAPERS = [
  "ms-scrap ms-paper-bone relative p-6 [--ms-depth:12px]",
  "ms-scrap ms-paper-kraft ms-tear-3 relative p-6 [--ms-depth:12px]",
  "ms-scrap ms-paper-page ms-tear-2 relative p-6 [--ms-depth:12px]",
];

const library = libraryBySlug("mission-school");

/** Mission School's art for its slice of the home page. */
export default function MissionSchoolSlice() {
  return (
    <div className="font-ms-type text-ms-ink">
      <SliceSheet
        demos={COMPONENT_DEMOS}
        papers={PAPERS}
        ground="ms-table"
        plate="ms-scrap ms-paper-bone relative px-5 py-3 [--ms-depth:14px]"
        title="font-ms-hand text-[196px] font-semibold"
        label={
          <span className="ms-scrap ms-paper-red relative flex items-baseline gap-4 px-8 py-3 font-ms-hand text-5xl [--ms-depth:8px]">
            {library.name} <span className="text-3xl">{library.era}</span>
          </span>
        }
      />
    </div>
  );
}
