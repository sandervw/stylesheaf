import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

/** Where the project's source lives. */
export const GITHUB_URL = "https://github.com/sandervw/stylesheaf";

/** The top bar shared by every page. */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: "Stylesheaf" },
    githubUrl: GITHUB_URL,
  };
}
