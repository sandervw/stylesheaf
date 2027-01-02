# Stylesheaf

Open-source React and Tailwind component libraries, one per aesthetic. Each library commits fully to one period look and keeps shadcn's component names and props, so it drops into a shadcn project.

Six libraries are live: **Mission School**, inspired by the [CARI aesthetic](https://cari.institute/aesthetics/mission-school); **Indiecraft**, soft clay and wooden toy blocks, inspired by [its own](https://cari.institute/aesthetics/indiecraft); **Corporate Cyberspace**, glossy colour film and clear plastic on black, inspired by [its own](https://cari.institute/aesthetics/corporate-cyberspace); **Googie Kitsch**, 1950s roadside signs with stars inside, inspired by [its own](https://cari.institute/aesthetics/googie-kitsch); **Wacky Pomo**, a 1990s activity centre wall in leaning candy planes, inspired by [its own](https://cari.institute/aesthetics/wacky-pomo); and **Proof**, a printer's press proof marked up in red pencil.

## Install a component

Browse the libraries at [stylesheaf.dev](https://stylesheaf.dev), then install a component with the shadcn CLI:

```bash
npx shadcn@latest add https://stylesheaf.dev/r/base-ui/mission-school-button.json
```

For a Radix project, use `/r/radix/` in place of `/r/base-ui/`. Each component's page shows both commands.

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
| `pnpm test:look` | Compares component screenshots against the look lock, on Linux only |
| `pnpm check:architecture` | Checks import boundaries |
| `pnpm check:types` | Type-checks core, scripts, the Worker, and tests |

## Layout

```
core/catalog/     the catalog: libraries, components, item names, install commands
registry/         component and theme source, one folder per library
site/             the showcase and docs site (Next.js, Fumadocs)
scripts/          the registry manifests and the pages' content policies
worker/           the Worker in front of the static site
tests/            black-box specs and fixture projects
docs/             vision, architecture, glossary, use cases, research, mock-ups
```

## License

MIT.
