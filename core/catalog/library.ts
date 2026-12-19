export type Base = "base-ui" | "radix";

export const BASES: readonly Base[] = ["base-ui", "radix"];

export type LibraryStatus = "mocking" | "signed-off" | "live";

export interface Library {
  slug: string;
  name: string;
  era: string;
  inspirationSource: string;
  status: LibraryStatus;
}

const LIBRARIES: readonly Library[] = [];

/** The libraries shown on the site and served by the registry. */
export function liveLibraries(): Library[] {
  return LIBRARIES.filter((library) => library.status === "live");
}

/** The base a shadcn style installs from. */
export function baseOfStyle(style: string): Base {
  return style.startsWith("base-") ? "base-ui" : "radix";
}
