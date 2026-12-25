# Architecture

Terms follow [the glossary](glossary.md). Sections 1 and 6 are binding; change them in the same PR as the code that needs it. The boundary check enforces them.

## 1. Contexts, shells, and boundaries

A functional core with adapter shells. The product is static: the build turns the catalog and the library source into a showcase site and a registry, both plain files.

| Context (`core/`) | Owns |
|---|---|
| `catalog/` (core domain) | Libraries, components, bases, registry item names and contents, install commands, and the style-to-base rule |

| Upstream | Downstream | What crosses |
|---|---|---|
| `catalog` | `site/` | Library and component lists, component titles and bases, install commands |
| `catalog` | `scripts/` | The registry manifest as a plain object |
| `catalog` | `worker/` | The style-to-base rule, the production URL |
| `catalog` | `tests/look/` | Every library, its components, and whether its look is signed off |

No other context imports another. A shell calls contexts in turn and passes plain values; it makes no rule of its own. A new arrow or a new context changes this section.

| Shell | Runs in | Imports | Does |
|---|---|---|---|
| `site/` | Node at build; browser at view | Next.js, Fumadocs, Tailwind, `registry/`, core | Renders docs, live previews, and mock-up pages to static files |
| `scripts/` | Node at build | PostCSS, TypeScript, core | Reads each live library's theme and imports from `registry/`; writes one `registry.json` per base into `.registry/` for `shadcn build`; writes each built page's Content-Security-Policy |
| `worker/` | Cloudflare edge | core | Serves `site/out/` and maps each registry request's `{style}` to its base's folder; off production, points item dependencies at its own address |
| `registry/` | User's project | React, Tailwind, Base UI or Radix | Component and theme source that installs into a developer's project |

**Rules.** dependency-cruiser with `.dependency-cruiser.cjs`. Its command is under Commands in `CLAUDE.md`. Core imports nothing outside `core/`, and never touches I/O, the clock, randomness, or global state. `registry/` imports only React, Tailwind helpers (shadcn's `cn` from `@/lib/utils`, which the site maps to `site/lib/class-names.ts`), its primitive library, and files in its own library folder; a `theme.css` may also import `@fontsource` fonts. The projects in `tests/fixtures/` are exempt. No `utils`, `helpers`, `manager`, `common`, or `data` modules.

## 2. Data flows

- **Build:** `scripts/` reads the catalog and the live libraries' source, and writes `.registry/base-ui.json` and `.registry/radix.json`; `shadcn build` reads each with `registry/` and writes item JSON to `site/public/r/base-ui/` and `site/public/r/radix/`. `next build` then exports `site/` to `site/out/`, with each page's CSS inside its HTML and a `robots.txt` and `sitemap.xml` of the public pages, reading each live component's parts and props from its `registry/` source for the component pages and the search index. Last, `scripts/` adds each page's Content-Security-Policy to `site/out/`.
- **Install:** a developer runs their base's install command; the shadcn CLI fetches the item from `stylesheaf.dev/r/<base>/`, then the theme and sibling components it depends on, writes the components into their project, and merges the theme into their CSS file.
- **Review:** each PR deploys a preview; the CEO picks a direction from image mock-ups, then signs off the coded pages in a local review before the PR; look-lock screenshots are refreshed in the same PR, from the `look-lock` artifact of its failed CI run; Lighthouse CI scores the preview; merge deploys production.
- **Launch:** after a library goes live, the CEO runs security, web performance, and SEO rounds on production; findings become issues.

## 3. Domain model

- **Library:** slug, name, era, one-line description, inspiration source, status (`mocking`, `signed-off`, `live`), components, materials. Slugs are unique kebab-case. Only `live` libraries appear in the registry and the site's library list; a `signed-off` library's pages are unlisted and noindex; a `mocking` library shows only on its mock-up page.
- **Component:** shadcn name (such as `button`), whether it is primitive-backed. A primitive-backed component has both a Base UI and a Radix variant; a plain component has one source shared by both bases.
- **Base:** `base-ui` or `radix`. A shadcn style beginning `base-` maps to `base-ui`; every other style, and no style, maps to `radix`.
- **Registry item:** `<library>-<component>` installing to `@ui/<component>.tsx`, depending on `<library>-theme` and on each component it imports; its npm packages come from its imports. The theme item carries the library's CSS variables, fonts, and textures as rules the CLI merges. Install command, one per base: `npx shadcn@latest add https://stylesheaf.dev/r/<base>/<library>-<component>.json`.

## 4. Storage

No database and no user data. Catalog, source, mock-ups, and look-lock screenshots live in git; the build output is regenerated and gitignored.

## 5. Interfaces

- **Site:** `/` shows one slice per live library; `/<library>` previews every component; `/<library>/<component>` shows the live preview, and props and install command per base; docs search runs in the browser. Library pages wear their library's own look, from its `library.css`; what they load and the props tables are shared, in `site/lib/` and `site/components/`. `/mockups/<library>` shows mock-ups, `/mockups/<library>/slice` the source of a library's slice pictures, and `/mockups/home` the home page with every signed-off library; all are excluded from search engines.
- **Slice pictures:** the home page loads no library's theme or fonts. Each slice shows WebP screenshots of real components, in `site/app/(home)/slices/<library>/`; retake them when the library's look changes.
- **Registry:** `/r/{style}/<item>.json` in shadcn's `registry-item.json` schema, and `/r/{style}/registry.json`; a base's own name works as a style. A missing item returns 404.

## 6. Folder layout

One folder per context, one public entry point each; the rest is private.

```
core/catalog/            index.ts is the public entry
registry/package.json   exact pins for the packages registry items install
registry/<library>/      theme.css, base-ui/ (Base UI and plain components), radix/ (Radix variants)
site/                    Next.js + Fumadocs app: app/, content/, public/
scripts/                 registry manifests and content policies
worker/                  the Worker in front of the static site
tests/blackbox/          Playwright specs, one per use case
tests/look/              page match and look-lock specs, and signed-off/ screenshots taken on CI
tests/fixtures/          empty Base UI and Radix shadcn projects for install specs
docs/mockups/<library>/  image and coded mock-ups the CEO reviewed
```

## 7. Security

- **Assets:** the Cloudflare API token, and the trust developers place in installing our code.
- **Supply chain:** registry items contain only files from `registry/`, declare dependencies by exact package name, and run no scripts. Dependabot watches every dependency; lockfile installs only.
- **Untrusted input:** none at runtime; the site is static, and search runs over a prebuilt index.
- **Secrets:** `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in GitHub Actions secrets and the local `.env`; preview deploys skip pull requests from forks.
- **Domain:** Cloudflare redirects HTTP to HTTPS, refuses TLS below 1.2, and signs DNS with DNSSEC. The domain sends no mail, so its SPF and DMARC records reject any that claims to come from it.
- **Headers:** `site/public/_headers` serves HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and a policy against framing; HSTS is set nowhere else. Each page's own Content-Security-Policy tag allows scripts only from the site, Cloudflare Web Analytics, and the page's inline scripts by hash.

## 8. Risks

- **Registry index.** Listing `@stylesheaf` needs approval by shadcn. Until then the install command uses the full URL, base included.
- **Base transforms.** Base UI and Radix props differ (`render` and `asChild`). Fallback: the install spec runs in both fixtures, so a mismatch fails CI.
- **The user's CSS.** A shadcn project's `tailwind.css` redefines `data-selected:`, and Tailwind drops theme colors it cannot find by full name. Components use `[data-selected]` selectors and whole variable names.
- **Fumadocs concentration.** Two main maintainers. Fallback: content is MDX and ports to another docs layer.
