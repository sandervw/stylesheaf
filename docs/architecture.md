# Architecture

Terms follow [the glossary](glossary.md). Sections 1 and 6 are binding; change them in the same PR as the code that needs it. The boundary check enforces them.

## 1. Contexts, shells, and boundaries

A functional core with adapter shells. The build turns the catalog and the library source into a showcase site and a registry, both plain files.

| Context (`core/`) | Owns |
|---|---|
| `catalog/` (core domain) | Libraries, components, bases, registry items, install commands, and the style-to-base rule |

| Upstream | Downstream | What crosses |
|---|---|---|
| `catalog` | `site/` | Libraries, components, install commands |
| `catalog` | `scripts/` | The registry manifest |
| `catalog` | `worker/` | The style-to-base rule, the production URL |
| `catalog` | `tests/look/` | The signed-off libraries and their components |

No other context imports another. A shell calls contexts in turn and passes plain values; it makes no rule of its own. A new arrow or a new context changes this section.

| Shell | Runs in | Imports | Does |
|---|---|---|---|
| `site/` | Node at build; browser at view | Next.js, Fumadocs, Tailwind, `registry/`, core | Renders docs, previews, and mock-up pages |
| `scripts/` | Node at build | PostCSS, TypeScript, core | Writes registry manifests and content policies |
| `worker/` | Cloudflare edge | core | Serves the site and maps registry styles to bases |
| `registry/` | User's project | React, Tailwind, Base UI or Radix | Component and theme source |

**Rules.** dependency-cruiser with `.dependency-cruiser.cjs`. Its command is under Commands in `CLAUDE.md`. Core imports nothing outside `core/`, and never touches I/O, the clock, randomness, or global state. `registry/` imports only React, Tailwind helpers, its primitive library, fonts, and its own library folder. No `utils`, `helpers`, `manager`, `common`, or `data` modules.

## 2. Data flows

- **Build:** `scripts/` writes a manifest per base, `shadcn build` turns them into `site/public/r/`, and `next build` exports `site/out/`.
- **Install:** the shadcn CLI fetches a component, its theme, and its siblings from `stylesheaf.dev/r/<base>/` into the developer's project.
- **Review:** each PR deploys a preview; merge deploys production.

## 3. Domain model

- **Library:** slug, name, era, description, inspiration source, status, components, materials. Only `live` libraries are public.
- **Component:** its shadcn name and whether it is primitive-backed. A primitive-backed component has a Base UI and a Radix variant; a plain one has a single source.
- **Base:** a shadcn style beginning `base-` maps to `base-ui`; every other maps to `radix`.
- **Registry item:** `<library>-<component>`, depending on `<library>-theme` and the components it imports.

## 4. Storage

No database and no user data. Everything lives in git; build output is gitignored.

## 5. Interfaces

- **Site:** `/`, `/<library>`, `/<library>/<component>`, and the unlisted `/mockups/<library>`.
- **Registry:** `/r/{style}/<item>.json` in shadcn's schema. A missing item returns 404.

## 6. Folder layout

One folder per context, one public entry point each; the rest is private.

```
core/catalog/            index.ts is the public entry
registry/<library>/      theme.css, base-ui/, radix/
site/                    Next.js and Fumadocs app
scripts/                 registry manifests and content policies
worker/                  the Worker in front of the static site
tests/blackbox/          one spec per use case
tests/look/              look-lock spec and signed-off screenshots
tests/fixtures/          empty shadcn projects for install specs
docs/mockups/<library>/  mock-ups the CEO picked
```

## 7. Security

- **Supply chain:** registry items contain only files from `registry/` and run no scripts. Lockfile installs only.
- **Secrets:** `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in GitHub Actions secrets and the local `.env`. Forks get no preview deploys.
- **Headers:** `site/public/_headers` sets them; each page carries its own Content-Security-Policy.
- **Email:** the domain sends none, and its SPF and DMARC records reject all.

## 8. Risks

- **Registry index.** Listing `@stylesheaf` needs shadcn's approval. Until then the install command uses the full URL.
