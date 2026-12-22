"use client";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import styles from "./home-slices.module.css";

/** What the site is, and the ways in besides the slices. */
export function SiteLinks() {
  const { setOpenSearch } = useSearchContext();
  return (
    <div className={styles.links}>
      <p>React and Tailwind component libraries, one per aesthetic.</p>
      <nav aria-label="Site">
        <button type="button" onClick={() => setOpenSearch(true)}>
          Search
        </button>
        <a href="/install">Install</a>
        <a href="https://github.com/sandervw/stylesheaf">GitHub</a>
      </nav>
    </div>
  );
}
