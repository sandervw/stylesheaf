"use client";
import { useSearchContext } from "fumadocs-ui/contexts/search";

/** Opens the site's search from an inked field. */
export function SearchField() {
  const { setOpenSearch } = useSearchContext();
  return (
    <button type="button" className="pf-frame h-9 w-52 cursor-pointer px-4 text-left text-pf-soft focus-visible:pf-aim md:ml-auto" onClick={() => setOpenSearch(true)}>
      Search...
    </button>
  );
}
