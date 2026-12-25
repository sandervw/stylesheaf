"use client";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { Clay } from "../../../registry/indiecraft/base-ui/clay.tsx";

/** Opens the site's search from a hollow in clay. */
export function SearchDish() {
  const { setOpenSearch } = useSearchContext();
  return (
    <button type="button" className="ic-stamp relative isolate h-17 w-full cursor-pointer rounded-[32px] px-8 text-left text-xl outline-none sm:w-64 md:ml-auto" onClick={() => setOpenSearch(true)}>
      <Clay size="sm" />
      <span aria-hidden className="ic-hollow inset-x-3.5 inset-y-3" />
      Search...
    </button>
  );
}
