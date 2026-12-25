import type { Metadata } from "next";
import { libraryBySlug } from "../../../../../core/catalog/index.ts";
import { Clay } from "../../../../../registry/indiecraft/base-ui/clay.tsx";
import { SliceSheet } from "../../slice-sheet.tsx";
import { COMPONENT_DEMOS } from "../component-demos.tsx";

export const metadata: Metadata = { title: "Indiecraft slice art", robots: { index: false, follow: false } };

const library = libraryBySlug("indiecraft");

/** Indiecraft's art for its slice of the home page. */
export default function IndiecraftSlice() {
  return (
    <SliceSheet
      demos={COMPONENT_DEMOS}
      papers={[""]}
      ground="ic-paper"
      plate="ic-ground relative isolate rounded-[44px] px-5 py-3"
      plateBacking={<Clay size="lg" />}
      title="ic-heading ic-rolled text-[158px]"
      label={
        <span className="ic-ground ic-ink relative isolate flex items-baseline gap-4 rounded-[36px] px-9 py-5">
          <Clay size="md" />
          <span className="ic-heading ic-rolled text-5xl">{library.name}</span>
          <span className="text-3xl">{library.era}</span>
        </span>
      }
    />
  );
}
