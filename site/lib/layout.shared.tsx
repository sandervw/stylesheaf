import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

/** The top bar shared by every page. */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: "Stylesheaf" },
    githubUrl: "https://github.com/sandervw/stylesheaf",
  };
}
