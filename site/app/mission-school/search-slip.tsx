"use client";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { Button } from "../../../registry/mission-school/base-ui/button.tsx";

/** Opens the site's search from a slip of paper. */
export function SearchSlip() {
  const { setOpenSearch } = useSearchContext();
  return (
    <Button variant="secondary" className="md:ml-auto" onClick={() => setOpenSearch(true)}>
      Search
    </Button>
  );
}
