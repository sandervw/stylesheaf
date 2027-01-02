export type Base = "base-ui" | "radix";

export const BASES: readonly Base[] = ["base-ui", "radix"];

/** Each base as its own project spells it. */
export const BASE_NAMES: Record<Base, string> = { "base-ui": "Base UI", radix: "Radix" };

export type LibraryStatus = "mocking" | "signed-off" | "live";

export interface Component {
  name: string;
  primitiveBacked: boolean;
}

export interface Library {
  slug: string;
  name: string;
  era: string;
  description: string;
  inspirationSource?: string;
  status: LibraryStatus;
  components: readonly Component[];
  /** Plain components the listed ones are made of. */
  materials?: readonly Component[];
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
    description: "Torn paper scraps on a dark table, marked up in red pencil.",
    inspirationSource: "https://cari.institute/aesthetics/mission-school",
    status: "live",
    components: [
      ...SHADCN_TWELVE,
      { name: "empty", primitiveBacked: false },
      { name: "face", primitiveBacked: false },
    ],
  },
  {
    slug: "indiecraft",
    name: "Indiecraft",
    era: "2000s",
    description: "Soft clay and wooden toy blocks, squashed and thumbprinted by hand.",
    inspirationSource: "https://cari.institute/aesthetics/indiecraft",
    status: "live",
    components: [
      ...SHADCN_TWELVE,
      { name: "empty", primitiveBacked: false },
    ],
    materials: [
      { name: "clay", primitiveBacked: false },
      { name: "wood", primitiveBacked: false },
    ],
  },
  {
    slug: "corporate-cyberspace",
    name: "Corporate Cyberspace",
    era: "2000s",
    description: "Glossy colour film and clear plastic on black, wired like a circuit board.",
    inspirationSource: "https://cari.institute/aesthetics/corporate-cyberspace",
    status: "live",
    components: [
      ...SHADCN_TWELVE,
      { name: "empty", primitiveBacked: false },
    ],
    materials: [{ name: "lettering", primitiveBacked: false }],
  },
  {
    slug: "googie-kitsch",
    name: "Googie Kitsch",
    era: "1950s",
    description: "Roadside diner signs in flat bright inks, with a night of stars inside.",
    inspirationSource: "https://cari.institute/aesthetics/googie-kitsch",
    status: "live",
    components: [
      ...SHADCN_TWELVE,
      { name: "empty", primitiveBacked: false },
    ],
    materials: [
      { name: "cutout", primitiveBacked: false },
      { name: "emblem", primitiveBacked: false },
      { name: "cursor-rocket", primitiveBacked: false },
      { name: "lettering", primitiveBacked: false },
    ],
  },
  {
    slug: "wacky-pomo",
    name: "Wacky Pomo",
    era: "1990s",
    description: "A children's activity centre wall, painted in leaning candy planes.",
    inspirationSource: "https://cari.institute/aesthetics/wacky-pomo",
    status: "live",
    components: [
      ...SHADCN_TWELVE,
      { name: "empty", primitiveBacked: false },
    ],
    materials: [{ name: "board", primitiveBacked: false }],
  },
  {
    slug: "proof",
    name: "Proof",
    era: "1950s",
    description: "A printer's press proof in black ink, marked up in red pencil.",
    status: "live",
    components: [
      ...SHADCN_TWELVE,
      { name: "empty", primitiveBacked: false },
      { name: "progress", primitiveBacked: true },
    ],
  },
];

/** Whether a library is listed, searchable, and open to search engines. */
export function isLive(library: Library): boolean {
  return library.status === "live";
}

/** The libraries shown on the site and served by the registry. */
export function liveLibraries(): Library[] {
  return LIBRARIES.filter(isLive);
}

/** The libraries whose look the CEO has approved, live or not. */
export function signedOffLibraries(): Library[] {
  return LIBRARIES.filter((library) => library.status !== "mocking");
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

/** Every component a library installs, its materials included. */
export function installedComponents(library: Library): readonly Component[] {
  return [...library.components, ...(library.materials ?? [])];
}

/** A component's name as a heading: `button` becomes `Button`. */
export function componentTitle(component: Component): string {
  return component.name.charAt(0).toUpperCase() + component.name.slice(1);
}

/** The bases a component has its own source for. */
export function basesOf(component: Component): readonly Base[] {
  return component.primitiveBacked ? BASES : ["base-ui"];
}
