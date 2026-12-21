export type Base = "base-ui" | "radix";

export const BASES: readonly Base[] = ["base-ui", "radix"];

export type LibraryStatus = "mocking" | "signed-off" | "live";

export interface Component {
  name: string;
  primitiveBacked: boolean;
}

export interface Library {
  slug: string;
  name: string;
  era: string;
  inspirationSource?: string;
  status: LibraryStatus;
  components: readonly Component[];
}

const SHADCN_TWELVE: readonly Component[] = [
  { name: "button", primitiveBacked: true },
  { name: "card", primitiveBacked: false },
  { name: "input", primitiveBacked: true },
  { name: "textarea", primitiveBacked: false },
  { name: "checkbox", primitiveBacked: true },
  { name: "select", primitiveBacked: true },
  { name: "badge", primitiveBacked: true },
  { name: "alert", primitiveBacked: false },
  { name: "tabs", primitiveBacked: true },
  { name: "accordion", primitiveBacked: true },
  { name: "dialog", primitiveBacked: true },
  { name: "tooltip", primitiveBacked: true },
];

const LIBRARIES: readonly Library[] = [
  {
    slug: "mission-school",
    name: "Mission School",
    era: "1990s",
    inspirationSource: "https://cari.institute/aesthetics/mission-school",
    status: "signed-off",
    components: [
      ...SHADCN_TWELVE,
      { name: "empty", primitiveBacked: false },
      { name: "face", primitiveBacked: false },
    ],
  },
  {
    slug: "proof",
    name: "Proof",
    era: "1950s",
    status: "signed-off",
    components: [
      ...SHADCN_TWELVE,
      { name: "empty", primitiveBacked: false },
      { name: "progress", primitiveBacked: true },
    ],
  },
];

/** The libraries shown on the site and served by the registry. */
export function liveLibraries(): Library[] {
  return LIBRARIES.filter((library) => library.status === "live");
}

/** The base a shadcn style installs from. */
export function baseOfStyle(style: string): Base {
  return style.startsWith("base-") ? "base-ui" : "radix";
}

/** The library with this slug; throws when there is none. */
export function libraryBySlug(slug: string): Library {
  const library = LIBRARIES.find((candidate) => candidate.slug === slug);
  if (library === undefined) {
    throw new Error(`No library ${slug}`);
  }
  return library;
}
