"use client";
import { useSearchContext } from "fumadocs-ui/contexts/search";

/** Opens the site's search from a pale well. */
export function SearchField() {
  const { setOpenSearch } = useSearchContext();
  return (
    <button type="button" className="cc-field flex h-17 w-full cursor-pointer px-3.5 pt-3.5 pb-4 text-left text-lg focus-visible:cc-ring sm:w-72 md:ml-auto" onClick={() => setOpenSearch(true)}>
      <span className="flex size-full cc-well items-center px-4 lowercase">Search...</span>
    </button>
  );
}
