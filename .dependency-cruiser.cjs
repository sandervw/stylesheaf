// Architecture rules from docs/architecture.md sections 1 and 6.

const CONTEXTS = ["catalog"];
const GRAB_BAG_NAMES = ["utils", "helpers", "manager", "common", "data", "shared", "misc"];

// Packages a registry item may import.
const REGISTRY_PACKAGES = [
  "react",
  "react-dom",
  "@base-ui/react",
  "radix-ui",
  "@radix-ui/[a-z-]+",
  "clsx",
  "tailwind-merge",
  "class-variance-authority",
];
const PACKAGE_FOLDER = "node_modules/";

/** The import rules that `pnpm check:architecture` enforces. */
module.exports = {
  forbidden: [
    {
      name: "core-is-pure",
      severity: "error",
      comment: "Core imports only core: no package, no node: built-in, no shell.",
      from: { path: "^core/" },
      to: { pathNot: "^core/" },
    },
    ...CONTEXTS.map((context) => ({
      name: "outsiders-use-the-door",
      severity: "error",
      comment: `Code outside ${context} imports only core/${context}/index.ts.`,
      from: { pathNot: `^core/${context}/` },
      to: { path: `^core/${context}/`, pathNot: `^core/${context}/index\\.ts$` },
    })),
    {
      name: "no-core-root-files",
      severity: "error",
      comment: "Core holds context folders only; a new context updates docs/architecture.md.",
      from: { path: `^core/(?!(${CONTEXTS.join("|")})/)` },
      to: {},
    },
    {
      name: "registry-installs-standalone",
      severity: "error",
      comment: "A library imports only its own folder, React, Tailwind helpers (shadcn's `@/lib/utils` included), and its primitive library.",
      from: { path: "^registry/([^/]+)/" },
      to: {
        pathNot: ["^registry/$1/", "^@/lib/utils$", `${PACKAGE_FOLDER}(${REGISTRY_PACKAGES.join("|")})/`],
      },
    },
    {
      name: "scripts-use-core-only",
      severity: "error",
      comment: "The registry build reads the catalog; it imports no other shell.",
      from: { path: "^scripts/" },
      to: { path: "^(site|registry|tests|worker)/" },
    },
    {
      name: "site-imports-no-scripts",
      severity: "error",
      comment: "The site imports core and registry only.",
      from: { path: "^site/" },
      to: { path: "^(scripts|tests|worker)/" },
    },
    {
      name: "worker-uses-core-only",
      severity: "error",
      comment: "The Worker imports core only.",
      from: { path: "^worker/" },
      to: { path: "^(site|registry|scripts|tests)/" },
    },
    {
      name: "no-grab-bag-names",
      severity: "error",
      comment: "Name a file or folder for what it does, using the glossary.",
      from: { path: `(^|/)(${GRAB_BAG_NAMES.join("|")})(\\.|/|$)`, pathNot: "node_modules/" },
      to: {},
    },
    {
      name: "no-circular",
      severity: "error",
      comment: "No import cycles, type-only imports included.",
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: "(^|/)(\\.next|out|\\.source)/|^tests/fixtures/" },
    extraExtensionsToScan: [".css"],
    tsPreCompilationDeps: true,
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "require", "node", "default", "types"],
      mainFields: ["module", "main", "types", "typings"],
    },
  },
};
