---
name: handoff
description: Current project state, next work, parked questions, and gotchas. Use at the start of every session, and update it when the state or next work changes.
---

# Handoff

Current state and next work. Rewrite this file (`.claude/skills/handoff/SKILL.md`) when stale; never log history.

## State

- The scaffold is live at stylesheaf.dev: Next.js and Fumadocs static export behind a Worker that maps each registry style to its base. PR previews deploy to `pr-<n>-stylesheaf.sam-vanwilligen.workers.dev`.
- Mission School's direction is Cutout (`docs/mockups/mission-school/README.md`). No library code yet.
- Backlog: MVP issues #3 to #6 (`mvp`); enhancements #7 to #12 and the faces add-on #20; one issue per remaining library, #14 to #18 and Proof #21.
- Reference images are local only, in `docs/inspiration/<library>/` (gitignored).

## Next

1. #3 Mission School theme, twelve components, and coded mock-up, built to the Cutout images.
2. #4 Showcase site, then #5 and #6.

## Parked

- React Aria as a third base.
- The order of the other six libraries (#14 to #18, #21); decided after Mission School launches.
- Our own MCP server.

## Gotchas

- `gh pr merge` is blocked by `.claude/hooks/require_reviews.py` until each required review has a PASS comment on the PR.
- When CI runs the black-box suite slower than your machine, split the suite across runners; never raise the worker count.
- An unquoted `: ` in an agent `description` breaks loading. Agent, skill, and hook changes need a session restart.
- Escape backslashes in the blackbox-tester's `safeFlags` regexes as `\\`.
- `CLAUDE.md` is at the 500-word limit; cut a clause for every one added.
- The shadcn CLI fills `{style}` with the user's full style name; `worker/index.ts` maps `base-*` styles to `/r/base-ui/` and the rest to `/r/radix/`.
- The `mockups` scripts read the user's OpenRouter key from `OPENROUTER_IMAGES_KEY`, the `image` skill's key file, or `~/.local/share/auth.json`.
