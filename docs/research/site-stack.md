# Site stack

**Question.** What framework builds the showcase site and its live component previews?

**Recommendation.** Next.js 16 with Fumadocs 17, built with `output: 'export'` into plain static files. It is React and Tailwind v4 throughout, so previews are the real components with no island wiring, Fumadocs ships static search, and it is the path coding agents know best. Static export is printing the book once instead of running a press on every visit.

| | Next.js 16 + Fumadocs 17 (static export) | Astro 7 + Starlight 0.43 | TanStack Start + Fumadocs | Next.js + Nextra 4 |
|---|---|---|---|---|
| Fits the need | Full: static HTML for SEO, static search, React previews, per-library layouts | Fastest pages and Pagefind search, but every preview is an island and per-section re-skinning fights Starlight | Good, Vite dev speed | Works, but risky |
| Connected libraries | next 16.5, fumadocs 17.0, Tailwind 4.3, shadcn CLI | @astrojs/react, Starlight Tailwind | @tanstack/react-start 1.170 | nextra 4.6 |
| Development flow | `next dev`, MDX, `next build` emits `out/` | Astro pages, React only in islands | Vite dev, prerender | Like Fumadocs |
| Cost | Free | Free | Free | Free |
| Maintenance, license | MIT; Fumadocs very active, concentrated in two maintainers | MIT, many maintainers; Starlight still 0.x | MIT, active, younger docs path | MIT; no npm release since 2025-12-04 |
| Reversibility | Medium: MDX ports, layouts do not | Medium | Medium | Medium |
| Rules out | Server features (none needed) | Shared React context between page and preview | Fewer docs-site examples | Confidence in fixes |

## Next.js + Fumadocs

- Static export and a browser-side Orama search index that needs no server ([static deploy](https://github.com/fuma-nama/fumadocs/blob/dev/apps/docs/content/docs/(framework)/[framework]/deploying/static.mdx), [static search](https://github.com/fuma-nama/fumadocs/blob/dev/examples/next-static/app/api/search/route.ts)).
- Fumadocs UI is Tailwind v4 only ([theme](https://github.com/fuma-nama/fumadocs/blob/dev/apps/docs/content/docs/ui/theme.mdx)); shadcn's own site runs Next 16, Fumadocs, and Tailwind 4 ([apps/v4](https://github.com/shadcn-ui/ui/blob/main/apps/v4/package.json)).
- Each library's look is scoped under a wrapper attribute such as `[data-library="mission-school"]`. Not confirmed: whether the App Router unloads one route group's CSS on navigation; scoping avoids the question.

## Astro + Starlight

- Tailwind v4 through `@astrojs/starlight-tailwind` ([guide](https://github.com/withastro/starlight/blob/main/docs/src/content/docs/guides/css-and-tailwind.mdx)); Cloudflare acquired the Astro team on 2026-01-16, and Astro stays MIT ([press release](https://www.cloudflare.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development/)).
- The showcase is React components, so every preview, tab switcher, and props playground becomes a hydrated island (researcher's judgement).

## TanStack Start

- 1.170.1, MIT, active; Fumadocs supports it officially ([Fumadocs README](https://github.com/fuma-nama/fumadocs/blob/dev/README.md)). Less precedent as a registry site.

## Nextra

- Last npm publish 2025-12-04, 326 open issues, most recent commits by renovate-bot: slowing (npm, GitHub API).
