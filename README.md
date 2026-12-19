# Stylesheaf

Open-source React and Tailwind component libraries, one per aesthetic. Each library commits fully to one period look and keeps shadcn's component names and props, so it drops into a shadcn project.

The first library is **Mission School**, inspired by the [CARI aesthetic](https://cari.institute/aesthetics/mission-school).

## Install a component

Browse the libraries at [stylesheaf.dev](https://stylesheaf.dev), then install a component with the shadcn CLI:

```bash
npx shadcn@latest add @stylesheaf/mission-school-button
```

It works with Base UI and Radix projects; the CLI picks the right variant from your `components.json`.

## Develop

Needs Node 24, pnpm, and Python 3.10 or newer for the repo's checks.

```bash
pnpm install
pnpm dev
```

| Command | Does |
|---|---|
| `pnpm build` | Builds the registry and the static site |
| `pnpm test:blackbox` | Runs the use-case specs in `tests/blackbox/` |
| `pnpm test:look` | Compares component screenshots against the look lock |
| `pnpm check:architecture` | Checks import boundaries |
| `pnpm check:types` | Type-checks core, scripts, the Worker, and tests |

## Layout

```
core/catalog/     the catalog: libraries, components, item names, install commands
registry/         component and theme source, one folder per library
site/             the showcase and docs site (Next.js, Fumadocs)
scripts/          the registry manifests
worker/           the Worker in front of the static site
tests/            black-box specs and fixture projects
docs/             vision, architecture, glossary, use cases, research, mock-ups
```

## License

MIT.
