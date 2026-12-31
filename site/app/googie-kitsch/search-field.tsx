"use client";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { Cutout } from "../../../registry/googie-kitsch/base-ui/cutout.tsx";

/** Opens the site's search from a cream strip. */
export function SearchField() {
  const { setOpenSearch } = useSearchContext();
  return (
    <button type="button" className="relative isolate h-20 w-full cursor-pointer px-8 text-left font-gk-brush text-4xl text-[#6d5f45] hover:[--gk-edge:var(--color-gk-gold)] focus-visible:gk-ring sm:w-72 md:ml-auto" onClick={() => setOpenSearch(true)}>
      <Cutout shape="flag" className="text-gk-paper" />
      Search...
    </button>
  );
}
