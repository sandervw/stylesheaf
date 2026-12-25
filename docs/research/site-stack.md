# Site stack

**Question.** What framework builds the showcase site and its live previews?

**Recommendation.** Next.js 16 with Fumadocs, exported to static files. Previews are the real React components, search needs no server, and coding agents know it well.

| | Next.js + Fumadocs | Astro + Starlight | TanStack Start + Fumadocs |
|---|---|---|---|
| Fits the need | Full | Every preview is an island | Good |
| Maintenance | Active, two main maintainers | Active | Active, younger |
| Rules out | Server features | Shared React context | Many examples |

Sources: [Fumadocs static export](https://github.com/fuma-nama/fumadocs/blob/dev/apps/docs/content/docs/(framework)/[framework]/deploying/static.mdx), [Starlight](https://github.com/withastro/starlight).
