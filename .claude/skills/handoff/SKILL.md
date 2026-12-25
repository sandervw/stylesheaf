---
name: handoff
description: Current project state, next work, parked questions, and gotchas. Use at the start of every session, and update it when the state or next work changes.
---

# Handoff

Current state and next work. Rewrite this file (`.claude/skills/handoff/SKILL.md`) when stale; never log history.

## State

- The scaffold is live at stylesheaf.dev: Next.js and Fumadocs static export behind a Worker that maps each registry style to its base. PR previews deploy to `pr-<n>-stylesheaf.sam-vanwilligen.workers.dev`.
- Mission School is signed off: theme, twelve components, and the noindex pages `/mockups/mission-school` and `/mockups/mission-school/study` are live. Its torn edges, shadows, and grain come from `paper_kit.py` in the `mockups` skill, reading `docs/mockups/mission-school/paper-kit/`.
- Mission School's faces add-on is signed off: `face`, `empty`, and a `character` slot on Alert, Tooltip, and Dialog; sheet at `/mockups/mission-school/faces`.
- Proof is signed off: theme, fourteen components with print-shop reactions, and noindex pages under `/mockups/proof`. Its ink masks come from `press_kit.py`; both libraries' red-pencil marks come from `pencil_kit.py`.
- Indiecraft is live, and the CEO plans to rework its latest details: theme, thirteen components, and noindex pages under `/mockups/indiecraft`. Its clay and wood are materials that install with its components. `clay_kit.py` writes the theme's filters; `clay_slab.mjs` makes `site/app/indiecraft/slab.webp`, the tiled clay behind the props tables.
- The showcase site has the home page's slices, each library's own library and component pages, and search. All three libraries are `live`; the catalog's order is the home page's.
- The icon is Leaf S: `site/app/icon.svg`, `site/app/apple-icon.png`, and `docs/brand/icon-one-colour.svg` for the shadcn listing.
- The registry serves every live library's components and theme for both bases, by full URL until shadcn lists us. UC-03 installs into the projects in `tests/fixtures/`; the look lock compares every signed-off component on CI.
- Backlog: enhancements #7 to #12; one issue per remaining library, #15 to #18.
- Reference images are local only, in `docs/inspiration/<library>/` (gitignored).

## Next

1. Ask the CEO what to change in Indiecraft before touching it. Parts the CEO has not signed off: the tab's clay ring, the thicker green link underline on focus, the tooltip pole's yellow dab, the checkbox's near rim, the accordion's cracks and shadow, the dialog's clay "×", and Proof's smaller focus crop marks.
2. Faults the `look-reviewer` still reports in Indiecraft: square green tint on selected letters, the accordion's tight focus coil, flat dish bottoms, no thumbprint on the checkbox, flat bunting rope and knots, a tooltip flag that doesn't wrap its pole, and the flat "No homework yet" heading. Fix only those the CEO picks.
3. The `@stylesheaf` directory PR waits on shadcn's team: `gh pr list -R shadcn-ui/ui --author sandervw --state all`. Once listed, move the site's install commands and UC-03 to the namespace.
4. Corporate Cyberspace comes next, once the CEO says go: sort its references into directions on one sheet.

## Parked

- React Aria as a third base.
- Our own MCP server.

## Gotchas

- For a few seconds after a deploy, some Cloudflare locations miss the new files. Wait before checking the live site, and never cache `/_next/static/` for long: `_headers` also applies to 404s.
- The domain's SPF and DMARC records reject all mail. Change both before sending any from stylesheaf.dev.
- `gh pr merge` is blocked by `.claude/hooks/require_reviews.py` until each required review has a PASS comment on the PR.
- `pnpm test:blackbox` serves the last build in `site/out`; run `pnpm build` first.
- Each library's theme and fonts load from `library.css` in its own mock-up folder; `global.css` holds only the site's styles and scans no library's pages.
- `BASE_URL=<site> pnpm test:look page-match` checks a running dev server without a build.
- When CI runs the black-box suite slower than your machine, split the suite across runners; never raise the worker count.
- A new outside script, font, or image host goes in `scripts/write-content-policies.ts`.
- Pages carry their CSS inline, so a link to another page loads no stylesheet; measure page load on a first visit.
- Pages built on Windows log 404s for Next's prefetch files, which the build misnames there.
- WebKit draws SVG filters without the graphics card and repaints the whole piece as it scrolls in; follow "Keep filtered looks fast" in the `mockups` skill.
- An unquoted `: ` in an agent `description` breaks loading. Agent, skill, and hook changes need a session restart.
- Escape backslashes in the blackbox-tester's `safeFlags` regexes as `\\`.
- `CLAUDE.md` is at the 500-word limit; cut a clause for every one added.
- The shadcn CLI fills `{style}` only for a registry in `components.json` or its own index; `worker/index.ts` maps `base-*` styles to `/r/base-ui/` and the rest to `/r/radix/`.
- Installed components run with shadcn's `tailwind.css`, which redefines `data-selected:` and others. Name theme colors in full in component code.
- Installing again repeats the theme's `@property` rules in the user's CSS.
- Inside a `@utility`, the shadcn CLI keeps an `@media` only around plain declarations. Rules for its `::before` go in a top-level `@media`. Check high contrast in an installed project; the site's own build hides this.
- The look lock runs on Linux only. To accept a new look, commit `tests/look/signed-off/` from the failed CI run's `look-lock` artifact.
- The `mockups` scripts read the user's OpenRouter key from `OPENROUTER_IMAGES_KEY`, the `image` skill's key file, or `~/.local/share/auth.json`.
