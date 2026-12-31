import type { Metadata } from "next";
import { libraryBySlug } from "../../../../../core/catalog/index.ts";
import { Cutout } from "../../../../../registry/googie-kitsch/base-ui/cutout.tsx";
import { Lettering } from "../../../../../registry/googie-kitsch/base-ui/lettering.tsx";
import { SliceSheet } from "../../slice-sheet.tsx";
import { COMPONENT_DEMOS } from "../component-demos.tsx";

export const metadata: Metadata = { title: "Googie Kitsch slice art", robots: { index: false, follow: false } };

const library = libraryBySlug("googie-kitsch");

/** A coral egg over a starry board. */
function Sign() {
  return (
    <>
      <Cutout shape="board" sky />
      <Cutout shape="egg" className="top-[4%] right-[2%] bottom-[4%] left-[2%] text-gk-coral" />
    </>
  );
}

/** Googie Kitsch's art for its slice of the home page. */
export default function GoogieKitschSlice() {
  return (
    <SliceSheet
      demos={COMPONENT_DEMOS}
      papers={["text-gk-paper"]}
      ground="gk-ground"
      plate="relative isolate text-gk-edge [--gk-burst-size:7rem]"
      plateBacking={<Sign />}
      title="font-gk-block text-[158px] stroke-gk-ink stroke-[14px] [paint-order:stroke]"
      label={
        <span className="relative isolate flex items-end gap-6 px-16 pt-9 pb-8 text-gk-edge">
          <Sign />
          <span className="text-6xl"><Lettering>{library.name}</Lettering></span>
          <span className="gk-text text-3xl text-gk-ink">{library.era}</span>
        </span>
      }
    />
  );
}
