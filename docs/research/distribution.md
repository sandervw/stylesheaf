# Distribution

**Question.** How do developers get Stylesheaf components into their own React and Tailwind projects?

**Recommendation.** A shadcn-format registry of static JSON, built with `shadcn build`, served from stylesheaf.dev, and listed in the official registry index so `npx shadcn add @stylesheaf/...` works with no setup. It is the only option where a developer swaps a component with the same CLI that installed the original, and the file lands in their repo as their own code. An npm package would be like renting furniture instead of buying it: users depend on our releases and must rewrite imports.

| | Static registry + registry index | GitHub registry | npm package | Registry and npm |
|---|---|---|---|---|
| Fits the need | Full: one command, same names, replaces `@ui/button.tsx` in place | Good, but `owner/repo/item` names | Poor: imports differ, so no drop-in swap | Both audiences |
| Connected libraries | shadcn CLI, any static host | shadcn CLI, public repo | npm, bundler, changesets | All |
| Development flow | `registry.json`, `shadcn build`, deploy `public/r` with the site | Root `registry.json`, no build | Build, version, publish per release | Two pipelines |
| Cost | Free | Free | Free | Free |
| Maintenance, license | shadcn MIT, very active | Same | Semver duty | Double release surface |
| Reversibility | High: JSON files move hosts | High | Medium: users rewrite imports to leave | Medium |
| Rules out | Versioned upgrades (users re-run `add`) | Clean `@stylesheaf/` names unless indexed | Users editing component code | Nothing, at double upkeep |

## Static registry + registry index

- `shadcn build` writes static JSON to `public/r`; any host serving JSON over HTTP works ([getting started](https://ui.shadcn.com/docs/registry/getting-started)).
- Namespaces map `@name` to a URL template with a required `{name}` and an optional `{style}` placeholder ([namespaces](https://ui.shadcn.com/docs/registry/namespace)).
- The index requires an open-source, public, flat registry whose `files` carry no `content`; once listed, the CLI adds the namespace to a user's `components.json` itself ([registry index](https://ui.shadcn.com/docs/registry/registry-index)).
- `files[].target` accepts `@ui/`, so a Mission School item installs as `@ui/button.tsx`; Tailwind v4 tokens ship in `cssVars.theme` and custom rules in `css` ([registry-item.json](https://ui.shadcn.com/docs/registry/registry-item-json)).
- Item names are unique per registry, so items carry the library's slug, such as `mission-school-button`. Not confirmed: whether the index accepts several namespaces on one domain.

## GitHub registry

- Any public repo with a root `registry.json` is a registry, installed as `shadcn add <user>/<repo>/<item>` with no build ([changelog](https://ui.shadcn.com/docs/changelog/2026-06-github-registries)). A free mirror if the index is ever unavailable.

## npm package

- shadcn's model is copy-in code that the user owns ([Base UI default changelog](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default)); a package cannot replace `components/ui/button.tsx` without import changes.
