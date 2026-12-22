"use client";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { GITHUB_URL } from "../../lib/layout.shared.tsx";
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
        <a href={GITHUB_URL}>GitHub</a>
      </nav>
    </div>
  );
}
