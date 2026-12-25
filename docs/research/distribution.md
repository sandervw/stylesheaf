# Distribution

**Question.** How do developers get Stylesheaf components into their own projects?

**Recommendation.** A shadcn-format registry of static JSON, served from stylesheaf.dev and listed in shadcn's index. A developer swaps a component with the same CLI that installed the original, and owns the code.

| | Static registry | GitHub registry | npm package |
|---|---|---|---|
| Fits the need | Full | Good, with longer names | Poor: imports change |
| Upkeep | Deploys with the site | None | A release each time |
| Rules out | Versioned upgrades | Short names | Editing component code |

Sources: [registry](https://ui.shadcn.com/docs/registry/getting-started), [index](https://ui.shadcn.com/docs/registry/registry-index), [GitHub registries](https://ui.shadcn.com/docs/changelog/2026-06-github-registries).
