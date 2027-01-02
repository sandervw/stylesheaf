"use client";
import { useSearchContext } from "fumadocs-ui/contexts/search";

/** Opens the site's search from a white field. */
export function SearchField() {
  const { setOpenSearch } = useSearchContext();
  return (
    <button type="button" className="relative flex h-11 w-full cursor-pointer items-center justify-between px-4 wp-well text-lg text-wp-navy/70 hover:border-wp-hot focus-visible:wp-box-ring sm:ml-auto sm:w-56" onClick={() => setOpenSearch(true)}>
      Search...
      <svg aria-hidden viewBox="0 0 24 24" className="size-5 text-wp-night">
        <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M15 15l5.5 5.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    </button>
  );
}
