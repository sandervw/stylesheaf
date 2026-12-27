import type { Metadata } from "next";
import { libraryBySlug } from "../../../../../core/catalog/index.ts";
import { Lettering } from "../../../../../registry/corporate-cyberspace/base-ui/lettering.tsx";
import { SliceSheet } from "../../slice-sheet.tsx";
import { COMPONENT_DEMOS } from "../component-demos.tsx";

export const metadata: Metadata = { title: "Corporate Cyberspace slice art", robots: { index: false, follow: false } };

const library = libraryBySlug("corporate-cyberspace");

/** Corporate Cyberspace's art for its slice of the home page. */
export default function CorporateCyberspaceSlice() {
  return (
    <SliceSheet
      demos={COMPONENT_DEMOS}
      papers={["text-cc-white"]}
      ground="cc-ground"
      plate="cc-card text-cc-ink"
      plateBacking={<div className="absolute inset-x-0 top-0 bottom-3 -z-1 cc-cap" />}
      title="font-cc-name text-[158px] font-[900] lowercase"
      label={
        <span className="block cc-card pb-3 text-cc-white lowercase">
          <span className="flex items-end gap-10 cc-cap px-9 pt-6 pb-7">
            <span className="grid max-w-min text-6xl leading-none"><Lettering>{library.name}</Lettering></span>
            <span className="cc-label text-3xl font-bold text-cc-ink">{library.era}</span>
          </span>
        </span>
      }
    />
  );
}
