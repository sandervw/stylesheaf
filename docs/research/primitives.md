# Primitives

**Question.** Which headless library do the interactive components wrap?

**Recommendation.** Write the source on Base UI, shadcn's default since July 2026, and also serve a Radix variant through the registry's `{style}` URL placeholder so existing Radix projects keep their `asChild` API. Only seven of the twelve MVP components touch a primitive, so the second variant is small. Primitives are the engine under the paint: a developer's project already picked its engine, and we ship paint for both.

| | Base UI + Radix variant | Base UI only | Radix only | React Aria |
|---|---|---|---|---|
| Fits the need | Full: new projects (Base UI default) and existing ones (Radix) | New projects; Radix users get `render` instead of `asChild` | Existing projects; off-default for new | Best accessibility and i18n, different prop model |
| Connected libraries | @base-ui/react 1.10, radix-ui 1.9, shadcn `{style}` | @base-ui/react | radix-ui | react-aria-components 1.23 |
| Development flow | Two variants only for primitive-backed files, served at `/r/{style}/{name}.json` | One variant | One variant | Different state and selector model |
| Cost | Free | Free | Free | Free |
| Maintenance, license | Both MIT; Base UI releases about monthly; Radix kept up by WorkOS, slower | MIT, very active | MIT, slower | Apache-2.0, Adobe, very active |
| Reversibility | High | High: add Radix later | High | Medium |
| Rules out | Nothing | Clean swap for older projects | Matching shadcn's default | Matching most shadcn projects' props |

## Base UI

- Base UI has been shadcn's default since July 2026; `-b radix` keeps Radix; registry items without a pinned base init as Base UI; moving between bases changes props, such as `asChild` to `render` ([changelog](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default)).
- 1.10.0 published 2026-12-18; `mui/base-ui` pushed 2026-12-19 (npm, GitHub API).

## Radix variant

- Radix "remains fully supported" ([changelog](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default)); `radix-ui` 1.9.1 published 2026-12-17.
- The CLI fills `{style}` from the user's `components.json`: styles starting `base-` get Base UI, others Radix, and a URL without a style falls back to Radix ([assistant-ui](https://www.assistant-ui.com/docs/base-ui.md)). Tailark and Shadcnblocks serve both this way ([Shadcnblocks](https://www.shadcnblocks.com/docs/blocks/base-ui)).
- Button, checkbox, select, tabs, accordion, dialog, and tooltip need both variants; card, input, textarea, badge, and alert are styled HTML (researcher's analysis).

## React Aria

- A first-class shadcn base since July 2026 via `init --base aria` ([changelog](https://ui.shadcn.com/docs/changelog/2026-07-react-aria)). Not confirmed: how third-party registries target it, or whether its props stay shadcn-shaped. Parked until after the MVP.
