# Primitives

**Question.** Which headless library do the interactive components wrap?

**Recommendation.** Base UI, shadcn's default, with a Radix variant for existing projects. The registry's `{style}` placeholder picks the right one.

| | Base UI + Radix | Base UI only | React Aria |
|---|---|---|---|
| Fits the need | New and existing projects | New projects | Different props |
| Upkeep | Two variants of some components | One | One |
| Rules out | Nothing | A clean swap for Radix users | Matching shadcn's props |

Sources: [Base UI default](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default), [React Aria](https://ui.shadcn.com/docs/changelog/2026-07-react-aria).
